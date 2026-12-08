import { apiUrl, fetchDefaults, jsonHeaders } from './workplaceApi';

// Public submissions are posted by public/riact-internship.html directly.

export async function fetchInternshipApplications() {
  const res = await fetch(apiUrl('/api/admin/internship'), {
    headers: jsonHeaders(),
    ...fetchDefaults(),
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.error || 'Could not load applications');
  return data;
}

export function internshipResumeUrl(id) {
  return apiUrl(`/api/admin/internship/${id}/resume`);
}

export async function deleteInternshipApplication(id) {
  const res = await fetch(apiUrl(`/api/admin/internship/${id}`), {
    method: 'DELETE',
    ...fetchDefaults(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not delete application');
  return data;
}
