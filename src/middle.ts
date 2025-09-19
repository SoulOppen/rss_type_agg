import { readConfig } from "./config";
import { getUser, User } from "./lib/db/queries/users";
import { type CommandHandler } from './commands.js'
type UserCommandHandler = (
    cmdName: string,
    user: User,
    ...args: string[]
) => Promise<void>;
type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;
export function middleware(handler: UserCommandHandler) {
    return async (cmdName: string, ...args: string[]) => {
        const userName = readConfig().currentUserName;
        const user = await getUser(userName);

        if (!user) {
            throw new Error(`User ${userName} not found`);
        }

        await handler(cmdName, user, ...args);
    };
}