import { getFeeds } from "./lib/db/queries/feeds";
import { getUsers } from "./lib/db/queries/users";
import { printFeed } from "./lib/db/queries/utils";

export async function handlerFeeds(cmdName: string, ...args: string[]) {
    let feeds = await getFeeds()
    if (feeds.length === 0) {
        console.log("No feeds found.");
        return;
    }

    const users = await getUsers();
    const userMap = new Map(users.map(u => [u.id, u]));
    for (let feed of feeds) {
        const user = userMap.get(feed.userId);
        if (!user) {
            console.warn(`⚠️ User with id ${feed.userId} not found for feed ${feed.name}`);
            continue;
        }
        printFeed(feed, user)
    }
}