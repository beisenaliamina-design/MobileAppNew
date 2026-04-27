import { Account, Client, Databases, Storage } from "appwrite";

export const client = new Client();

client
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject("69e7bfb1000869bc1b29");

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

export const DATABASE_ID = "69e7d50000306974c3c5";
export const USERS_COLLECTION_ID = "users";

export const MENU_COLLECTION_ID = "menu";
export const CATEGORIES_COLLECTION_ID = "categories";
export const CUSTOMIZATIONS_COLLECTION_ID = "customizations";

export const ASSETS_BUCKET_ID = "assets"; 