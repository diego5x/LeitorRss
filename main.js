async function fetchRSSWithProxy(proxyUrl, rssUrl) {
    try {
        const response = await fetch(`${proxyUrl}${encodeURIComponent(rssUrl)}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.contents;
    } catch (error) {
        console.error('Error fetching RSS feed through proxy:', error);
    }
}

function parseRSS(rssText) {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(rssText, 'application/xml');
    return xmlDoc;
}

function extractFeedItems(xmlDoc) {
    const items = xmlDoc.getElementsByTagName('item');
    const feedItems = [];

    for (let i = 0; i < items.length; i++) {
        const title = items[i].getElementsByTagName('title')[0].textContent;
        const link = items[i].getElementsByTagName('link')[0].textContent;
        const pubDate = items[i].getElementsByTagName('pubDate')[0]?.textContent;
        const description = items[i].getElementsByTagName('description')[0].textContent;
        feedItems.push({ title, link, pubDate, description });
    }

    return feedItems;
}