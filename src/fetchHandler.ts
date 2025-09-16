import { fetchFeed } from "./fetchFeed";
export async function handlerFetch(cmdName: string, ...args: string[]) {
    // if (args.length != 1) {
    //     throw new Error(`usage: ${cmdName} <name>`);
    // }

    const urlName = 'https://www.wagslane.dev/index.xml';
    let feed = await fetchFeed(urlName)
    console.log(feed);
}