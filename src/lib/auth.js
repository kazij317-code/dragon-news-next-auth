

// -------------------------------Start: 47_3 ---------------------------------------
// (2)st
// import { betterAuth } from "better-auth";

// export const auth = betterAuth({
//   //...
// });

// (2)en then install mongodb and mongodb adapter

// (3)st commit (2)
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

// const client = new MongoClient("mongodb://localhost:27017/database");
// (4)st
// const client = new MongoClient("mongodb+srv://kazij-code:<db_password>@cluster0.7w1huf7.mongodb.net/?appName=Cluster0");
// (4)en
// // (5)st
// const client = new MongoClient("mongodb+srv://kazij-code:<Nabhan@123>@cluster0.7w1huf7.mongodb.net/?appName=Cluster0");
// const db = client.db();
// // (5)en then copy: "mongodb+srv://kazij-code:<Nabhan@123>@cluster0.7w1huf7.mongodb.net/?appName=Cluster0" to .env file 

// (7)st
const client = new MongoClient(process.env.MONGO_URI);
const db = client.db();
// (7)en  

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    // Optional: if you don't provide a client, database transactions won't be enabled.
    client
  }),
});
// (3)en
// ---------------------End:47_3-(1) to () --------------------------------