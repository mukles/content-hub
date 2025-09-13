import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";
import app from "../src/index";
import Event from "../src/models/Event";

describe("Event API", () => {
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
    await Event.deleteMany({});
  });

  it("should create an event", async () => {
    const res = await request(app)
      .post("/api/events")
      .send({
        title: "Test Event",
        description: "Test Description",
        enable: true,
        events: [
          {
            title: "Sub",
            date: new Date(),
            location: "Room",
            image: "img.png",
          },
        ],
      });
    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe("Test Event");
  });

  it("should get all events", async () => {
    await Event.create({ title: "Test", description: "Desc", enable: true });
    const res = await request(app).get("/api/events");
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it("should get an event by id", async () => {
    const event = await Event.create({
      title: "Test",
      description: "Desc",
      enable: true,
    });
    const res = await request(app).get(`/api/events/${event._id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe("Test");
  });

  it("should update an event", async () => {
    const event = await Event.create({
      title: "Test",
      description: "Desc",
      enable: true,
    });
    const res = await request(app)
      .put(`/api/events/${event._id}`)
      .send({ title: "Updated" });
    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe("Updated");
  });

  it("should delete an event", async () => {
    const event = await Event.create({
      title: "Test",
      description: "Desc",
      enable: true,
    });
    const res = await request(app).delete(`/api/events/${event._id}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Event deleted");
  });
});
