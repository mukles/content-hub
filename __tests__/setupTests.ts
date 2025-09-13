import mongoose from "mongoose";

beforeAll(async () => {
  // Any global setup if needed
});

afterAll(async () => {
  await mongoose.disconnect();
});
