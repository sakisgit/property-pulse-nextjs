// Διαγνωστικό script — τρέξε: node --env-file=.env check-db.mjs
// (Σβήσε το αρχείο όταν τελειώσεις.)
import mongoose from 'mongoose';

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const dbName = mongoose.connection.name;
    console.log('✅ Συνδέθηκα στη βάση:', dbName);

    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📂 Collections:', collections.map((c) => c.name));

    const count = await mongoose.connection.db
      .collection('properties')
      .countDocuments();
    console.log(`🏠 Documents στο "properties": ${count}`);

    if (count > 0) {
      const sample = await mongoose.connection.db
        .collection('properties')
        .findOne();
      console.log('🔎 Δείγμα (name):', sample?.name);
    }
  } catch (err) {
    console.error('❌ Σφάλμα:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

run();
