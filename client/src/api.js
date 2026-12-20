async function request(path = '', options = {}) {
  let response;
  try {
    response = await fetch('/api/applications' + path, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers }
    });
  } catch {
    throw new Error('Cannot reach the server. Check your connection and try again.');
  }
  if (response.status === 204) return null;
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.message || 'Request failed. Please try again.');
    error.fields = result.errors || {};
    throw error;
  }
  return result;
}

export const api = {
  list: async () => (await request()).applications,
  create: async data => (await request('', { method: 'POST', body: JSON.stringify(data) })).application,
  update: async (id, data) => (await request('/' + id, { method: 'PATCH', body: JSON.stringify(data) })).application,
  remove: id => request('/' + id, { method: 'DELETE' })
};
