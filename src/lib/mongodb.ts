import { MongoClient } from "mongodb";
import type { SupportIssue } from "./types";

export type StoredIssue = Omit<SupportIssue, "id"> & { _id: string };

let connection: Promise<MongoClient> | undefined;

export async function getHandbookCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Set MONGODB_URI to connect to MongoDB.");

  if (!connection) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 4000,
      maxPoolSize: 10,
    });
    connection = client.connect().catch(async (error) => {
      connection = undefined;
      await client.close();
      throw error;
    });
  }

  const client = await connection;
  return client.db(process.env.MONGODB_DB || "kubota_it_support")
    .collection<StoredIssue>("support_handbook");
}

export async function closeHandbookConnection() {
  const current = connection;
  connection = undefined;
  if (current) await (await current).close();
}

export async function findHandbookIssues(ids: string[]): Promise<SupportIssue[]> {
  const collection = await getHandbookCollection();
  const records = await collection.find({ _id: { $in: ids } }, { maxTimeMS: 3000 }).toArray();
  return records.map(({ _id, ...record }) => ({ ...record, id: _id }));
}
