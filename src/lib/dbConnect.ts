import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGODB_URI as string;
const dbName = process.env.dbName as string;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});


export const collections = {
    UserActivation: "users",
    EXPENSES: "expenses",
    CATEGORIES: "categories"
}


export const dbConnect = async (collectionName: string) => {
    return client.db(dbName).collection(collectionName)
}