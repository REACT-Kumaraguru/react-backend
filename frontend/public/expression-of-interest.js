/* Paste the deployed Google Apps Script /exec URL here. */
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzj57KhMuEnkVmT9ViXhLRMRe552QGS1p36JUg4yuRN1Xs4s0RLPHL9KqWhns7P9bnh/exec';

(() => {
  const form = document.getElementById('form');
  const button = document.getElementById('go');
  const status = document.getElementById('submission-status');
  const cv = document.getElementById('cv');
  const fields = {
    name: ['fullName', 120], email: ['email', 254], phone: ['phone', 30],
    li: ['linkedin', 300], uni: ['university', 200], prog: ['programme', 20],
    spec: ['specialization', 200], year: ['year', 20], role: ['preferredRole', 200],
    why: ['whyRole', 5000], exp: ['experience', 5000], avail: ['availability', 300],
  };
  let busy = false;
  // Keep the same ID after a network failure so retrying cannot add a second row.
  let submissionId = '';
  let attempted = false;
  Object.entries(fields).forEach(([id, [, max]]) => {
    const input = document.getElementById(id);
    if (input.tagName !== 'SELECT') input.maxLength = max;
  });
  [...Object.keys(fields), 'cv'].forEach(id => {
    const input = document.getElementById(id);
    const error = document.createElement('span');
    error.id = `${id}-error`;
    error.className = 'err';
    input.closest('.f').append(error);
    input.setAttribute('aria-describedby', error.id);
  });

  function validate() {
    const errors = {};
    Object.entries(fields).forEach(([id, [, max]]) => {
      const input = document.getElementById(id);
      const value = input.value.trim();
      if (input.required && !value) errors[id] = 'This field is required.';
      else if (value.length > max) errors[id] = `Use at most ${max} characters.`;
      else if (input.tagName === 'SELECT' && !Array.from(input.options).some(o => o.value === value && value)) errors[id] = 'Select a valid option.';
    });
    const value = id => document.getElementById(id).value.trim();
    if (value('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) errors.email = 'Enter a valid email address.';
    if (value('phone') && (!/^\+?[\d\s().-]+$/.test(value('phone')) || !/^\d{10,15}$/.test(value('phone').replace(/\D/g, '')))) errors.phone = 'Enter a phone number with 10–15 digits.';
    if (value('li')) {
      try {
        const url = new URL(value('li'));
        if (url.protocol !== 'https:' || !['linkedin.com', 'www.linkedin.com'].includes(url.hostname) || !/^\/in\/[^/]+\/?$/.test(url.pathname) || url.username || url.password || url.port) throw new Error();
      } catch { errors.li = 'Enter a LinkedIn profile URL: https://www.linkedin.com/in/your-profile'; }
    }
    const file = cv.files[0];
    if (!file) errors.cv = 'Upload your résumé as a PDF.';
    else if (file.name.length > 200) errors.cv = 'Use a filename of at most 200 characters.';
    else if (!/\.pdf$/i.test(file.name) || (file.type && file.type !== 'application/pdf')) errors.cv = 'Only PDF files are accepted.';
    else if (!file.size || file.size > 5 * 1024 * 1024) errors.cv = 'Upload a non-empty PDF no larger than 5 MB.';
    [...Object.keys(fields), 'cv'].forEach(id => {
      document.getElementById(`${id}-error`).textContent = errors[id] || '';
      document.getElementById(id).setAttribute('aria-invalid', String(Boolean(errors[id])));
    });
    return Object.keys(errors);
  }

  form.addEventListener('input', () => { if (attempted && !busy) validate(); });
  cv.addEventListener('change', () => {
    document.getElementById('fname').textContent = cv.files[0]?.name || 'No file chosen';
    if (attempted && !busy) validate();
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    attempted = true;
    status.textContent = '';
    const errors = validate();
    if (errors.length) { document.getElementById(errors[0]).focus(); return; }
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(WEB_APP_URL)) {
      status.textContent = 'Submissions are not configured yet. Please contact the REACT team.';
      return;
    }
    busy = true;
    button.disabled = true;
    button.textContent = 'Submitting…';
    const controls = Array.from(form.querySelectorAll('input, select, textarea'));
    controls.forEach(input => { input.disabled = true; });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);
    try {
      const file = cv.files[0];
      const header = new Uint8Array(await file.slice(0, 5).arrayBuffer());
      if (String.fromCharCode(...header) !== '%PDF-') throw new Error('The selected file is not a valid PDF. Choose a PDF document.');
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = () => reject(new Error('Could not read the résumé. Please select it again.'));
        reader.readAsDataURL(file);
      });
      submissionId ||= crypto.randomUUID();
      const payload = { submissionId, resume: { name: file.name, type: 'application/pdf', data: base64 } };
      Object.entries(fields).forEach(([id, [key]]) => { payload[key] = document.getElementById(id).value.trim(); });
      const response = await fetch(WEB_APP_URL, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload), redirect: 'follow', signal: controller.signal,
      });
      if (!response.ok) throw new Error('The submission service is unavailable. Please retry.');
      const result = await response.json();
      if (result.status !== 'success' || result.submissionId !== submissionId) throw new Error(result.message || 'The server did not confirm your submission. Please retry.');
      form.innerHTML = '<div class="done"><h2>Thank you for your interest in REACT</h2><p class="hint">Your expression of interest and résumé have been saved. The team will reach out if there is a fit.</p></div>';
    } catch (error) {
      status.textContent = error.name === 'AbortError' || error instanceof TypeError || error instanceof SyntaxError
        ? 'We could not confirm your submission. Check your connection and retry; the same submission will not be saved twice.'
        : error.message;
    } finally {
      clearTimeout(timeout);
      busy = false;
      controls.forEach(input => { input.disabled = false; });
      button.disabled = false;
      button.textContent = 'Submit';
    }
  });
})();
