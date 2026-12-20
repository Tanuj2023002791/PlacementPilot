import mongoose from 'mongoose';
import Application, { STATUSES } from '../models/Application.js';

export function validateId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({ message: 'Invalid application ID.' });
  }
  next();
}

export async function listApplications(req, res) {
  const { status, search } = req.query;
  const query = {};
  if (status !== undefined) {
    if (typeof status !== 'string' || !STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Invalid status filter.' });
    }
    query.status = status;
  }
  if (search !== undefined) {
    if (typeof search !== 'string' || search.length > 100) return res.status(400).json({ message: 'Invalid search term.' });
    const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (escaped) query.$or = ['company', 'role', 'location'].map(key => ({ [key]: { $regex: escaped, $options: 'i' } }));
  }
  const applications = await Application.find(query).sort({ dateApplied: -1, createdAt: -1 });
  res.json({ applications });
}

export async function getApplication(req, res) {
  const application = await Application.findById(req.params.id);
  if (!application) return res.status(404).json({ message: 'Application not found.' });
  res.json({ application });
}

export async function createApplication(req, res) {
  const application = await Application.create(req.applicationData);
  res.status(201).json({ application });
}

export async function updateApplication(req, res) {
  const application = await Application.findByIdAndUpdate(req.params.id, { $set: req.applicationData }, { new: true, runValidators: true });
  if (!application) return res.status(404).json({ message: 'Application not found.' });
  res.json({ application });
}

export async function deleteApplication(req, res) {
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) return res.status(404).json({ message: 'Application not found.' });
  res.status(204).end();
}
