import test, { before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";

process.env.NODE_ENV = "test";
const { default: app } = await import("../server.js");

let mongo;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

beforeEach(async () => {
  await mongoose.connection.db.collection("tasks").deleteMany({});
});

after(async () => {
  await mongoose.disconnect();
  if (mongo) await mongo.stop();
});

test("GET /api/health reports that the API is running", async () => {
  const response = await request(app).get("/api/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
});

test("GET /api/tasks returns an empty task list initially", async () => {
  const response = await request(app).get("/api/tasks");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body.data, []);
});

test("POST /api/tasks validates the title and creates a task", async () => {
  const invalidResponse = await request(app)
    .post("/api/tasks")
    .send({ description: "Missing title" });

  assert.equal(invalidResponse.status, 400);

  const response = await request(app)
    .post("/api/tasks")
    .send({ title: "  Prepare assessment  ", description: "  Test API  " });

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.title, "Prepare assessment");
  assert.equal(response.body.data.description, "Test API");
  assert.equal(response.body.data.completed, false);
});

test("malformed JSON returns a client error instead of an internal server error", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .set("Content-Type", "application/json")
    .send('{"title":');

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Invalid JSON in request body.");
});

test("PUT /api/tasks/:id updates task fields and completion status", async () => {
  const created = await request(app)
    .post("/api/tasks")
    .send({ title: "Initial task" });

  const response = await request(app)
    .put(`/api/tasks/${created.body.data._id}`)
    .send({ title: "Updated task", completed: true });

  assert.equal(response.status, 200);
  assert.equal(response.body.data.title, "Updated task");
  assert.equal(response.body.data.completed, true);
});

test("PUT /api/tasks/:id rejects unsupported fields instead of silently ignoring them", async () => {
  const created = await request(app)
    .post("/api/tasks")
    .send({ title: "Keep supported fields only" });

  const response = await request(app)
    .put(`/api/tasks/${created.body.data._id}`)
    .send({ title: "Changed title", isAdmin: true });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.match(response.body.message, /Unsupported update field/);

  const unchanged = await request(app).get("/api/tasks");
  assert.equal(unchanged.body.data[0].title, "Keep supported fields only");
});

test("PUT /api/tasks/:id rejects invalid field types and empty updates", async () => {
  const created = await request(app)
    .post("/api/tasks")
    .send({ title: "Validate updates" });
  const id = created.body.data._id;

  const invalidCompleted = await request(app)
    .put(`/api/tasks/${id}`)
    .send({ completed: "true" });
  const emptyUpdate = await request(app)
    .put(`/api/tasks/${id}`)
    .send({});

  assert.equal(invalidCompleted.status, 400);
  assert.equal(emptyUpdate.status, 400);
});
test("DELETE /api/tasks/:id removes an existing task", async () => {
  const created = await request(app)
    .post("/api/tasks")
    .send({ title: "Delete me" });

  const response = await request(app)
    .delete(`/api/tasks/${created.body.data._id}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  const listResponse = await request(app).get("/api/tasks");
  assert.deepEqual(listResponse.body.data, []);
});

test("task endpoints reject invalid IDs and return 404 for missing tasks", async () => {
  const invalidUpdate = await request(app)
    .put("/api/tasks/not-an-object-id")
    .send({ completed: true });
  const invalidDelete = await request(app).delete("/api/tasks/not-an-object-id");

  assert.equal(invalidUpdate.status, 400);
  assert.equal(invalidDelete.status, 400);

  const missingId = new mongoose.Types.ObjectId().toString();
  const missingUpdate = await request(app)
    .put(`/api/tasks/${missingId}`)
    .send({ completed: true });
  const missingDelete = await request(app).delete(`/api/tasks/${missingId}`);

  assert.equal(missingUpdate.status, 404);
  assert.equal(missingDelete.status, 404);
});
