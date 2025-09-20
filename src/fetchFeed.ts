import { XMLParser } from 'fast-xml-parser'
export type RSSFeed = {
    channel: {
        title: string;
        link: string;
        description: string;
        item: RSSItem[];
    };
};

type RSSItem = {
    title: string;
    link: string;
    description: string;
    pubDate: string;
};
export async function fetchFeed(feedURL: string) {
    const resp = await fetch(feedURL, {
        headers: {
            "User-Agent": "gator"
        }
    })
    const body = await resp.text();
    let p = new XMLParser()
    let obj = p.parse(body)
    let channel = obj.rss.channel
    if (!channel) {
        throw new Error('No existe canal')
    }
    let { title, link, description } = channel
    if (!title && !link && !description) {
        throw new Error('Falta info requerida')
    }
    let item = channel.item
    if (!Array.isArray(item)) {
        item = []
    }
    let items: RSSItem[] = []
    for (let i of item) {
        let { title, link, description, pubDate } = i
        if (!title && !link && !description && !pubDate) {
            continue
        }
        items = [...items,
        {
            title: title,
            link: link,
            description: description,
            pubDate: pubDate
        }
        ]
    }
    let rObj: RSSFeed = {
        channel: {
            title,
            link,
            description,
            item: items
        }
    }
    return rObj
}