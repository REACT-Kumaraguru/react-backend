import { apiUrl, fetchDefaults, jsonHeaders } from './workplaceApi';

/** Public submission from the Aquabyte booth form. */
export async function submitVisitor(payload) {
  const res = await fetch(apiUrl('/api/visitors'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Submission failed. Please try again.');
  return data;
}

export async function fetchVisitors() {
  const res = await fetch(apiUrl('/api/admin/visitors'), {
    headers: jsonHeaders(),
    ...fetchDefaults(),
  });
  const data = await res.json().catch(() => []);
  if (!res.ok) throw new Error(data.error || 'Could not load visitors');
  return data;
}

export async function deleteVisitor(id) {
  const res = await fetch(apiUrl(`/api/admin/visitors/${id}`), {
    method: 'DELETE',
    ...fetchDefaults(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not delete visitor');
  return data;
}
