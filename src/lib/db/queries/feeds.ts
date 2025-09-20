import { db } from "..";
import { eq, sql } from "drizzle-orm";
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
export async function markFeedFetched(feedId: string) {
    const result = await db
        .update(feeds)
        .set({
            lastFetchAt: new Date(),
        })
        .where(eq(feeds.id, feedId))
        .returning();
    return firstOrUndefined(result);
}

export async function getNextFeedToFetch() {
    const result = await db
        .select()
        .from(feeds)
        .orderBy(sql`${feeds.lastFetchAt} desc nulls first`)
        .limit(1);
    return firstOrUndefined(result);
}