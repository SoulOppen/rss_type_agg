import { db } from "..";
import { eq } from "drizzle-orm";
import { feeds } from "../schema.js";
import { firstOrUndefined } from "./utils";
export type Feed = typeof feeds.$inferSelect;
export async function createFeed(name: string, url: string, userId: string) {
    const [result] = await db.insert(feeds).values({ name: name, url: url, userId: userId }).returning();
    return result;
}
export async function getFeeds() {
    const result = await db.select().from(feeds);
    return result;
}
export async function getFeedByURL(url: string) {
    const result = await db.select().from(feeds).where(eq(feeds.url, url));
    return firstOrUndefined(result);
}