import { apiUrl, fetchDefaults, jsonHeaders } from './workplaceApi';

/** Public submission — `formData` is a FormData with the fields + `resume` PDF. */
export async function submitSocialEoi(formData) {
  const res = await fetch(apiUrl('/api/social-eoi'), {
    method: 'POST',
    body: formData,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Submission failed. Please try again.');
  return data;
}

export async function fetchSocialEoiSubmissions() {
  const res = await fetch(apiUrl('/api/admin/social-eoi'), {
    headers: jsonHeaders(),
    ...fetchDefaults(),
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.error || 'Could not load submissions');
  return data;
}

export function socialEoiResumeUrl(id) {
  return apiUrl(`/api/admin/social-eoi/${id}/resume`);
}

export async function deleteSocialEoiSubmission(id) {
  const res = await fetch(apiUrl(`/api/admin/social-eoi/${id}`), {
    method: 'DELETE',
    ...fetchDefaults(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not delete submission');
  return data;
}
