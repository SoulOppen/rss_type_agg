import { handlerAddFeed } from "./addFeed.js";
import { handlerBrowse } from "./browse.js";
import { registerCommand, runCommand } from "./commands.js"
import { handlerFeeds } from "./feeds.js";
import { handlerAgg } from "./fetchHandler.js";
import { handlerFollow, handlerListFeedFollows, handlerUnfollow } from "./followHandler.js";
import { handlerLogin } from "./loginHandler.js";
import { middleware } from "./middle.js";
import { handlerRegister } from "./registerHandler.js";
import { handlerReset } from "./restetHandler.js";
import { handlerUsers } from "./usersHandler.js";
async function main() {
    const args = process.argv.slice(2);
    const cmdName = args[0];
    const cmdArgs = args.slice(1);
    if (args.length < 1) {
        console.log("usage: cli <command> [args...]");
        process.exit(1);
    }
    const commandsRegistry = {}
    registerCommand(commandsRegistry, "login", handlerLogin)
    registerCommand(commandsRegistry, "register", handlerRegister)
    registerCommand(commandsRegistry, "reset", handlerReset)
    registerCommand(commandsRegistry, "users", handlerUsers)
    registerCommand(commandsRegistry, "agg", handlerAgg)
    registerCommand(commandsRegistry, "addfeed", middleware(handlerAddFeed))
    registerCommand(commandsRegistry, "feeds", handlerFeeds)
    registerCommand(commandsRegistry, "follow", middleware(handlerFollow));
    registerCommand(commandsRegistry, "unfollow", middleware(handlerUnfollow));
    registerCommand(commandsRegistry, "following", middleware(handlerListFeedFollows));
    registerCommand(
        commandsRegistry,
        "browse",
        middleware(handlerBrowse),
    );
    if (!args[0]) {
        console.log('That not enough arguments were provided.')
        process.exit(1)
    }
    try {
        await runCommand(commandsRegistry, cmdName, ...cmdArgs);
    } catch (err) {
        if (err instanceof Error) {
            console.error(`Error running command ${cmdName}: ${err.message}`);
        } else {
            console.error(`Error running command ${cmdName}: ${err}`);
        }
        process.exit(1);
    }
    process.exit(0);
}

main();
