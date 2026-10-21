// Run: node --test google-scripts/tests/internship-expression-of-interest-ug.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../internship-expression-of-interest-ug.gs'), 'utf8');
function payload() {
  return { submissionId: '12345678-1234-4123-8123-123456789abc', fullName: 'Test Applicant',
    email: 'applicant@example.com', phone: '+91 9876543210', linkedin: 'https://www.linkedin.com/in/applicant',
    university: 'Test University', programme: 'BE / BTech', specialization: 'Community Development', year: '4th year',
    preferredRole: '', whyRole: 'I want to contribute to education.', experience: '', availability: 'Immediately',
    resume: { name: 'resume.pdf', type: 'application/pdf', data: Buffer.from('%PDF-1.7 test').toString('base64') } };
}
function environment({ failAppend = false, missingConfig = false, failDrive = false, failSpreadsheet = false } = {}) {
  const rows = [];
  let files = 0, trashed = 0, released = 0;
  const sheet = {
    getLastRow: () => rows.length,
    appendRow(row) { if (failAppend && rows.length) throw new Error('Sheets unavailable'); rows.push(row); },
    setFrozenRows() {},
    getRange: (row, col, count, columns) => ({
      setFontWeight() {},
      getValues: () => [rows[0]],
      createTextFinder: id => ({ matchEntireCell: () => ({ findNext: () => rows.slice(1).some(r => r[0] === id) }) }),
    }),
  };
  const context = vm.createContext({
    console: { error() {}, log() {} },
    Utilities: { base64Decode: value => [...Buffer.from(value, 'base64')], newBlob: (...args) => args },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => missingConfig ? '' : 'configured-id' }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, hasLock: () => true, releaseLock: () => released++ }) },
    SpreadsheetApp: { openById: () => { if (failSpreadsheet) throw new Error('No access'); return { getSheetByName: () => sheet }; }, flush() {} },
    DriveApp: { getFolderById: () => ({ createFile: () => {
      if (failDrive) throw new Error('Drive access denied');
      files++; return { getUrl: () => 'https://drive.google.com/file/d/test', setTrashed: () => trashed++ };
    } }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: text => ({ setMimeType: () => JSON.parse(text) }) },
  });
  vm.runInContext(source, context);
  return { context, rows, counts: () => ({ files, trashed, released }),
    post: data => context.doPost({ postData: { contents: JSON.stringify(data) } }) };
}
test('receiver accepts fields without server-side validation', () => {
  const env = environment(); const data = payload();
  data.fullName = ''; data.email = 'any value'; data.phone = '123';
  data.linkedin = 'any URL'; data.programme = 'BSc'; data.year = '3rd year';
  data.whyRole = 'a'.repeat(5001);
  assert.equal(env.post(data).status, 'success');
  assert.equal(env.rows[1][3], 'any value');
});
test('receiver accepts omitted fields and resume', () => {
  const env = environment();
  assert.equal(env.post({ submissionId: payload().submissionId }).status, 'success');
  assert.equal(env.counts().files, 0);
  assert.equal(env.rows[1][15], '');
});
test('retries save exactly one response and one file', () => {
  const env = environment();
  assert.equal(env.post(payload()).status, 'success');
  assert.equal(env.post(payload()).status, 'success');
  assert.equal(env.rows.length, 2); // header and response
  assert.equal(env.counts().files, 1);
  assert.equal(env.counts().released, 2);
  assert.equal(env.rows[1][15], 'https://drive.google.com/file/d/test');
});
test('sheet write failure does not report success and removes the orphan upload', () => {
  const env = environment({ failAppend: true });
  const result = env.post(payload());
  assert.equal(result.status, 'error');
  assert.equal(result.code, 'save');
  assert.equal(env.counts().trashed, 1);
  assert.equal(env.counts().released, 1);
});
test('missing setup returns an actionable configuration error', () => {
  const result = environment({ missingConfig: true }).post(payload());
  assert.equal(result.code, 'configuration');
  assert.match(result.message, /setupSheet/);
});
test('spreadsheet access failure identifies the failed operation', () => {
  assert.equal(environment({ failSpreadsheet: true }).post(payload()).code, 'spreadsheet');
});
test('Drive access failure identifies the resume upload', () => {
  const env = environment({ failDrive: true });
  assert.equal(env.post(payload()).code, 'resume');
  assert.equal(env.rows.length, 1);
});
test('stores spreadsheet formula prefixes as literal text', () => {
  const env = environment(); const data = payload(); data.fullName = '=IMPORTXML("url")';
  assert.equal(env.post(data).status, 'success');
  assert.equal(env.rows[1][2], '\'=IMPORTXML("url")');
  assert.equal(env.rows[1][4], "'+91 9876543210");
});
test('rejects malformed JSON', () => {
  const env = environment();
  assert.equal(env.context.doPost({ postData: { contents: '{' } }).status, 'error');
});
function browserEnvironment(reply = 'success') {
  const listeners = {}, elements = {}, data = payload();
  const mapping = { name: 'fullName', email: 'email', phone: 'phone', li: 'linkedin', uni: 'university',
    prog: 'programme', spec: 'specialization', year: 'year', role: 'preferredRole', why: 'whyRole', exp: 'experience', avail: 'availability' };
  function element(id) {
    return elements[id] ||= { value: '', textContent: '', innerHTML: '', tagName: 'INPUT',
      required: !['role', 'exp'].includes(id), disabled: false,
      setAttribute() {}, closest: () => ({ append(error) { elements[error.id] = error; } }),
      addEventListener(type, fn) { listeners[`${id}:${type}`] = fn; }, focus() {} };
  }
  Object.entries(mapping).forEach(([id, key]) => { element(id).value = data[key]; });
  ['prog', 'year'].forEach(id => {
    element(id).tagName = 'SELECT'; element(id).options = [{ value: element(id).value }];
  });
  const bytes = Buffer.from('%PDF-1.7 test');
  element('cv').files = [{ name: 'resume.pdf', size: bytes.length, type: 'application/pdf',
    slice: () => ({ arrayBuffer: async () => bytes.subarray(0, 5) }) }];
  element('form').querySelectorAll = () => Object.keys(mapping).concat('cv').map(element);
  let requests = 0;
  const context = vm.createContext({
    document: { getElementById: element, createElement: () => ({}) }, URL, AbortController,
    Uint8Array, setTimeout, clearTimeout, crypto: { randomUUID: () => data.submissionId },
    FileReader: class { readAsDataURL() { this.result = 'data:application/pdf;base64,' + data.resume.data; this.onload(); } },
    fetch: async (_, options) => {
      requests++;
      const submitted = JSON.parse(options.body);
      assert.equal(submitted.resume.data, data.resume.data);
      return { ok: true, json: async () => ({ status: reply, submissionId: submitted.submissionId, message: 'Save failed' }) };
    },
  });
  let script = fs.readFileSync(path.join(__dirname, '../../frontend/public/expression-of-interest-ug.js'), 'utf8');
  script = script.replace(/const WEB_APP_URL = [^;]*;/, "const WEB_APP_URL = 'https://script.google.com/macros/s/test/exec';");
  vm.runInContext(script, context);
  return { elements, requests: () => requests, submit: () => listeners['form:submit']({ preventDefault() {} }) };
}
test('browser blocks invalid input before making a request', async () => {
  const env = browserEnvironment(); env.elements.email.value = 'invalid';
  await env.submit();
  assert.equal(env.requests(), 0);
  assert.match(env.elements['email-error'].textContent, /valid email/);
});
test('browser confirms successful sheet submission', async () => {
  const env = browserEnvironment(); await env.submit();
  assert.equal(env.requests(), 1);
  assert.match(env.elements.form.innerHTML, /have been saved/);
});
test('browser preserves the form and re-enables submit on server failure', async () => {
  const env = browserEnvironment('error'); await env.submit();
  assert.equal(env.elements.form.innerHTML, '');
  assert.equal(env.elements['submission-status'].textContent, 'Save failed');
  assert.equal(env.elements.go.disabled, false);
});
test('browser prevents concurrent double submissions', async () => {
  const env = browserEnvironment(); await Promise.all([env.submit(), env.submit()]);
  assert.equal(env.requests(), 1);
});
