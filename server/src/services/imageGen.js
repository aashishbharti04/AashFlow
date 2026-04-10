async function searchUnsplash(topic) {
  // Unsplash free API (no key needed for demo, 50 req/hr)
  const query = encodeURIComponent(topic.slice(0, 50));
  const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=6&orientation=squarish&client_id=demo`;

  try {
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        return data.results.map((img) => ({
          url: img.urls.regular,
          thumb: img.urls.small,
          alt: img.alt_description || topic,
          credit: img.user.name,
          creditLink: img.user.links.html,
        }));
      }
    }
  } catch {
    // Fallback if Unsplash fails
  }

  // Fallback: use picsum.photos (always free, no key)
  return Array.from({ length: 6 }, (_, i) => ({
    url: `https://picsum.photos/seed/${encodeURIComponent(topic)}-${i}/1024/1024`,
    thumb: `https://picsum.photos/seed/${encodeURIComponent(topic)}-${i}/400/400`,
    alt: topic,
    credit: 'Picsum Photos',
    creditLink: 'https://picsum.photos',
  }));
}

async function generateImage(topic) {
  // Return multiple image options from free sources
  const images = await searchUnsplash(topic);
  return images;
}

module.exports = { generateImage, searchUnsplash };
