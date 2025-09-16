import { readConfig } from "./config.js"
import { getUsers } from "./lib/db/queries/users.js";
export async function handlerUsers(cmdName: string, ...args: string[]) {
    let users = await getUsers()
    for (let user of users) {
        console.log(`* ${user.name} ${user.name === readConfig().currentUserName ? '(current)' : ''}`)
    }
}