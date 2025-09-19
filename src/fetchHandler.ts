import { readConfig } from "./config";
import { fetchFeed } from "./fetchFeed";
import { printFeedFollow } from "./followHandler";
import { createFeed } from "./lib/db/queries/feeds";
import { createFeedFollow } from "./lib/db/queries/feeds_follows";
import { getUser } from "./lib/db/queries/users";
import { printFeed } from "./lib/db/queries/utils";
export async function handlerFetch(cmdName: string, ...args: string[]) {
    if (args.length !== 2) {
        throw new Error(`usage: ${cmdName} <feed_name> <url>`);
    }

    const config = readConfig();
    const user = await getUser(config.currentUserName);

    if (!user) {
        throw new Error(`User ${config.currentUserName} not found`);
    }

    const feedName = args[0];
    const url = args[1];

    const feed = await createFeed(feedName, url, user.id);
    if (!feed) {
        throw new Error(`Failed to create feed`);
    }

    const feedFollow = await createFeedFollow(user.id, feed.id);

    printFeedFollow(user.name, feedFollow.feedName);

    console.log("Feed created successfully:");
    printFeed(feed, user);
}
