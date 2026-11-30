import dotenv from "dotenv";
import { SUPPORT_ISSUES } from "../src/data/support-issues";
import { closeHandbookConnection, getHandbookCollection } from "../src/lib/mongodb";

dotenv.config({ path: ".env.local", quiet: true });

async function seedDatabase() {
  try {
    const collection = await getHandbookCollection();
    const result = await collection.bulkWrite(
      SUPPORT_ISSUES.map(({ id, ...issue }) => ({
        updateOne: {
          filter: { _id: id },
          update: { $setOnInsert: issue },
          upsert: true,
        },
      })),
      { ordered: false }
    );
    console.log(`Handbook ready. Inserted ${result.upsertedCount}, already present ${result.matchedCount}.`);
  } finally {
    await closeHandbookConnection();
  }
}

seedDatabase().catch(({ message }) => {
  console.error("Could not seed the IT handbook:", message);
  process.exitCode = 1;
});
