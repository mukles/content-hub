import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";
import app from "../src/index";
import Notice from "../src/models/Notice";

describe("Notice API", () => {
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
    await Notice.deleteMany({});
  });

  it("should create a notice", async () => {
    const res = await request(app)
      .post("/api/notices")
      .send({
        title: "Test Notice",
        description: "Test Description",
        enable: true,
        notices: [{ title: "Sub", description: "Sub desc", image: "img.png" }],
      });
    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe("Test Notice");
  });

  it("should get all notices", async () => {
    await Notice.create({ title: "Test", description: "Desc", enable: true });
    const res = await request(app).get("/api/notices");
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it("should get a notice by id", async () => {
    const notice = await Notice.create({
      title: "Test",
      description: "Desc",
      enable: true,
    });
    const res = await request(app).get(`/api/notices/${notice._id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe("Test");
  });

  it("should update a notice", async () => {
    const notice = await Notice.create({
      title: "Test",
      description: "Desc",
      enable: true,
    });
    const res = await request(app)
      .put(`/api/notices/${notice._id}`)
      .send({ title: "Updated" });
    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe("Updated");
  });

  it("should delete a notice", async () => {
    const notice = await Notice.create({
      title: "Test",
      description: "Desc",
      enable: true,
    });
    const res = await request(app).delete(`/api/notices/${notice._id}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Notice deleted");
  });
});
