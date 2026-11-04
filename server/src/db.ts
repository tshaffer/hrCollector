import mongoose from "mongoose";

export async function connectToDatabase(uri: string): Promise<void> {
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri);
  const { host, name } = mongoose.connection;
  console.log(`[db] connected to ${host}/${name}`);
}
