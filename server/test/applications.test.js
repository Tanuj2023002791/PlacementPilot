import { before, after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import Application from '../src/models/Application.js';

process.env.NODE_ENV = 'test';
const { default: app } = await import('../src/app.js');
let mongo;
const sample = { company: 'Test Labs', role: 'Developer Intern', dateApplied: '2026-12-18', type: 'Internship', status: 'Applied', followUpDate: '2026-12-20' };

before(async () => {
  // MONGODB_TEST_URI is optional; must refer to a dedicated disposable database.
  const uri = process.env.MONGODB_TEST_URI;
  if (uri) {
    // Force a unique disposable database even if the URI points elsewhere.
    await mongoose.connect(uri, { dbName: 'placementpilot_test_' + process.pid + '_' + Date.now(), serverSelectionTimeoutMS: 5000 });
  } else {
    mongo = await MongoMemoryServer.create();
    await mongoose.connect(mongo.getUri());
  }
});
beforeEach(async () => { await Application.deleteMany({}); });
after(async () => {
  if (mongoose.connection.readyState === 1) await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  if (mongo) await mongo.stop();
});

test('health endpoint confirms MongoDB connection', async () => {
  const response = await request(app).get('/api/health').expect(200);
  assert.equal(response.body.database, 'connected');
});

test('create persists record in MongoDB and GET returns it', async () => {
  const response = await request(app).post('/api/applications').send(sample).expect(201);
  const id = response.body.application._id;
  assert.equal((await Application.findById(id)).company, sample.company);
  const fetched = await request(app).get('/api/applications/' + id).expect(200);
  assert.equal(fetched.body.application.role, sample.role);
  const list = await request(app).get('/api/applications').expect(200);
  assert.equal(list.body.applications.length, 1);
});

test('patch changes stage and notes without replacing other fields', async () => {
  const record = await Application.create(sample);
  const response = await request(app).patch('/api/applications/' + record.id).send({ status: 'Interview', notes: 'Prepare REST APIs' }).expect(200);
  assert.equal(response.body.application.status, 'Interview');
  assert.equal(response.body.application.company, sample.company);
  assert.equal((await Application.findById(record.id)).notes, 'Prepare REST APIs');
});

test('delete removes the record and subsequent fetch returns 404', async () => {
  const record = await Application.create(sample);
  await request(app).delete('/api/applications/' + record.id).expect(204);
  assert.equal(await Application.findById(record.id), null);
  await request(app).get('/api/applications/' + record.id).expect(404);
});

test('validation rejects missing fields, invalid dates, status and unsafe links', async () => {
  const response = await request(app).post('/api/applications').send({ company: '   ', role: '', dateApplied: '2026-02-30', status: 'Unknown', link: 'javascript:alert(1)' }).expect(400);
  assert.deepEqual(Object.keys(response.body.errors).sort(), ['company', 'dateApplied', 'link', 'role', 'status']);
  assert.equal(await Application.countDocuments(), 0);
});

test('patch validates input before modifying the database', async () => {
  const record = await Application.create(sample);
  await request(app).patch('/api/applications/' + record.id).send({ status: 'Wrong' }).expect(400);
  await request(app).patch('/api/applications/' + record.id).send({ company: { $ne: null } }).expect(400);
  assert.equal((await Application.findById(record.id)).status, 'Applied');
});

test('search and status filters work and search treats regex as literal', async () => {
  await Application.create([sample, { ...sample, company: 'Other Studio', status: 'Offer' }]);
  const result = await request(app).get('/api/applications').query({ search: 'test', status: 'Applied' }).expect(200);
  assert.equal(result.body.applications.length, 1);
  const literal = await request(app).get('/api/applications').query({ search: '.*' }).expect(200);
  assert.equal(literal.body.applications.length, 0);
  await request(app).get('/api/applications').query({ status: 'Nope' }).expect(400);
});

test('malformed identifiers and nonexistent records have proper status codes', async () => {
  await request(app).get('/api/applications/not-an-id').expect(400);
  const id = new mongoose.Types.ObjectId().toString();
  await request(app).patch('/api/applications/' + id).send({ status: 'Interview' }).expect(404);
  await request(app).delete('/api/applications/' + id).expect(404);
});

test('malformed JSON and unknown API routes return JSON errors', async () => {
  await request(app).post('/api/applications').set('Content-Type', 'application/json').send('{broken').expect(400);
  const response = await request(app).get('/api/unknown').expect(404);
  assert.equal(response.body.message, 'API route not found.');
});
test('patch rejects an empty body without changing the record', async () => {
  const record = await Application.create(sample);

  const response = await request(app)
    .patch('/api/applications/' + record.id)
    .send({})
    .expect(400);

  assert.equal(
    response.body.message,
    'Provide at least one valid field to update.'
  );

  assert.equal(
    (await Application.findById(record.id)).status,
    sample.status
  );
});