import { apiUrl, fetchDefaults, jsonHeaders } from './workplaceApi';

/** Public submission — `formData` is a FormData with the fields + `resume` PDF. */
export async function submitInterest(formData) {
  const res = await fetch(apiUrl('/api/interest'), {
    method: 'POST',
    body: formData,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Submission failed. Please try again.');
  return data;
}

export async function fetchInterestSubmissions() {
  const res = await fetch(apiUrl('/api/admin/interest'), {
    headers: jsonHeaders(),
    ...fetchDefaults(),
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.error || 'Could not load submissions');
  return data;
}

export function interestResumeUrl(id) {
  return apiUrl(`/api/admin/interest/${id}/resume`);
}

export async function deleteInterestSubmission(id) {
  const res = await fetch(apiUrl(`/api/admin/interest/${id}`), {
    method: 'DELETE',
    ...fetchDefaults(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not delete submission');
  return data;
}
