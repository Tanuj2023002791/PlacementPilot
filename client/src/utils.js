export const statuses = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
export const types = ['Internship', 'Full-time', 'Part-time', 'Contract'];
export const today = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
};
export const formatDate = date => date ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(date + 'T00:00:00Z')) : '—';
export const initials = company => company.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
export const stageClass = status => status.toLowerCase();
export const isActive = app => !['Offer', 'Rejected'].includes(app.status);
