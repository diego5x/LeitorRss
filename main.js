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