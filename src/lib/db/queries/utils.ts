import { feeds, users } from "../schema.js";
export function firstOrUndefined<T>(items: T[]) {
    if (items.length === 0) {
        return;
    }
    return items[0];
}

// Tipos derivados de las tablas
export type Feed = typeof feeds.$inferSelect;
export type User = typeof users.$inferSelect;

export function printFeed(feed: Feed, user: User) {
    console.log("---- Feed ----");
    console.log(`ID: ${feed.id}`);
    console.log(`Name: ${feed.name}`);
    console.log(`URL: ${feed.url}`);
    console.log(`Created At: ${feed.createdAt}`);
    console.log(`Updated At: ${feed.updatedAt}`);
    console.log(`Owner: ${user.name}`);
    console.log("--------------");
}
