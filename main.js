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


function displayFeedItems(feedItems) {
    const container = document.getElementById('feed-container');
    container.innerHTML = feedItems
        .map(
            (item) => `
                    <div class="feed-item">
                        <h3><a href="${item.link}" target="_blank">${item.title}</a></h3>
                        <p>${item.description}</p>
                        <p>${item.pubDate}</p>
                    </div>
                `
        )
        .join('');
}


const proxyUrl = 'https://api.allorigins.win/get?url='; // Public CORS proxy
const rssUrl = 'https://itsfoss.com/rss/';
fetchRSSWithProxy(proxyUrl, rssUrl).then((rssText) => {
    const xmlDoc = parseRSS(rssText);
    const feedItems = extractFeedItems(xmlDoc);
    displayFeedItems(feedItems);
});