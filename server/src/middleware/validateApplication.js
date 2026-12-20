import { STATUSES, TYPES, isCalendarDate, isHttpUrl } from '../models/Application.js';

const limits = { company: 80, role: 120, location: 100, link: 500, notes: 1200 };
const fields = ['company', 'role', 'type', 'status', 'dateApplied', 'followUpDate', 'location', 'link', 'notes'];

// Explicitly allow only known fields; do not pass arbitrary client objects to MongoDB.
export function validateApplication(req, res, next) {
  const input = req.body;
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return res.status(400).json({ message: 'Request body must be an object.' });
  }
  const errors = {};
  const data = {};
  for (const key of fields) {
    if (!(key in input)) continue;
    if (typeof input[key] !== 'string') {
      errors[key] = 'Must be text.';
      continue;
    }
    data[key] = input[key].trim();
    if (limits[key] && data[key].length > limits[key]) errors[key] = `Maximum ${limits[key]} characters.`;
  }
  const partial = req.method === 'PATCH';
  for (const key of ['company', 'role', 'dateApplied']) {
    if ((!partial || key in input) && !data[key] && !errors[key]) errors[key] = 'This field is required.';
  }
  if (data.type !== undefined && !TYPES.includes(data.type)) errors.type = 'Choose a valid job type.';
  if (data.status !== undefined && !STATUSES.includes(data.status)) errors.status = 'Choose a valid status.';
  if (data.dateApplied && !isCalendarDate(data.dateApplied)) errors.dateApplied = 'Enter a valid date.';
  if (data.followUpDate && !isCalendarDate(data.followUpDate)) errors.followUpDate = 'Enter a valid date.';
  if (data.link && !isHttpUrl(data.link)) errors.link = 'Enter an HTTP or HTTPS URL.';
  if (partial && Object.keys(data).length === 0 && Object.keys(errors).length === 0) {
    return res.status(400).json({ message: 'Provide at least one valid field to update.' });
  }
  if (Object.keys(errors).length) {
    return res.status(400).json({ message: 'Please correct the highlighted fields.', errors });
  }
  req.applicationData = data;
  next();
}
