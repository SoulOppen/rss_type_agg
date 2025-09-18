import { readConfig } from "./config";
import { createFeed } from "./lib/db/queries/feeds";
import { getUser } from "./lib/db/queries/users";
import { printFeed } from "./lib/db/queries/utils";

export async function handlerAddFeed(cmdName: string, ...args: string[]) {
    if (args.length !== 2) {
        throw new Error(`usage: ${cmdName} <name> <url>`);
    }

    const config = readConfig();
    if (!config.currentUserName) {
        throw new Error("No current user configured. Please set a user first.");
    }

    const user = await getUser(config.currentUserName);
    if (!user) {
        throw new Error(`User '${config.currentUserName}' not found in database.`);
    }

    const nFeed = await createFeed(args[0], args[1], user.id);
    printFeed(nFeed, user)
}
