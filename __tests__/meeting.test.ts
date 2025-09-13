import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";
import app from "../src/index";
import Meeting from "../src/models/Meeting";

describe("Meeting API", () => {
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  afterEach(async () => {
    await Meeting.deleteMany({});
  });

  it("should create a meeting", async () => {
    const res = await request(app)
      .post("/api/meetings")
      .send({
        title: "Test Meeting",
        description: "Test Description",
        enable: true,
        meetings: [
          {
            title: "Sub",
            description: "Sub desc",
            date: new Date(),
            location: "Room",
          },
        ],
      });
    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe("Test Meeting");
  });

  it("should get all meetings", async () => {
    await Meeting.create({ title: "Test", description: "Desc", enable: true });
    const res = await request(app).get("/api/meetings");
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it("should get a meeting by id", async () => {
    const meeting = await Meeting.create({
      title: "Test",
      description: "Desc",
      enable: true,
    });
    const res = await request(app).get(`/api/meetings/${meeting._id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe("Test");
  });

  it("should update a meeting", async () => {
    const meeting = await Meeting.create({
      title: "Test",
      description: "Desc",
      enable: true,
    });
    const res = await request(app)
      .put(`/api/meetings/${meeting._id}`)
      .send({ title: "Updated" });
    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe("Updated");
  });

  it("should delete a meeting", async () => {
    const meeting = await Meeting.create({
      title: "Test",
      description: "Desc",
      enable: true,
    });
    const res = await request(app).delete(`/api/meetings/${meeting._id}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Meeting deleted");
  });
});
