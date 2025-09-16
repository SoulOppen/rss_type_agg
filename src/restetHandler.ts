import { resetUser } from "./lib/db/queries/users.js";

export async function handlerReset(cmdName: string, ...args: string[]) {
    await resetUser()
    console.log(`User table clean`)
}