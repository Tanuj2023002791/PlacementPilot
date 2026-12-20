import mongoose from 'mongoose';

export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
export const TYPES = ['Internship', 'Full-time', 'Part-time', 'Contract'];

// Store calendar dates as YYYY-MM-DD strings to avoid timezone shifts.
export function isCalendarDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function isHttpUrl(value) {
  if (value === '') return true;
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

const schema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 80 },
  role: { type: String, required: true, trim: true, maxlength: 120 },
  type: { type: String, enum: TYPES, default: 'Internship' },
  status: { type: String, enum: STATUSES, default: 'Applied' },
  dateApplied: { type: String, required: true, validate: { validator: isCalendarDate, message: 'Use a valid application date.' } },
  followUpDate: { type: String, default: '', validate: { validator: v => v === '' || isCalendarDate(v), message: 'Use a valid follow-up date.' } },
  location: { type: String, trim: true, default: '', maxlength: 100 },
  link: { type: String, trim: true, default: '', maxlength: 500, validate: { validator: isHttpUrl, message: 'Enter an HTTP or HTTPS URL.' } },
  notes: { type: String, trim: true, default: '', maxlength: 1200 }
}, { timestamps: true, versionKey: false });

schema.index({ status: 1, dateApplied: -1 });
export default mongoose.model('Application', schema);
