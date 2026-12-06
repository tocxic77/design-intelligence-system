/**
 * Unsplash Source Adapter
 * Searches and evaluates images from Unsplash API
 */

export async function search(options) {
  const { query, limit, apiKey } = options;
  
  if (!apiKey) {
    return { results: [], error: 'UNSPLASH_ACCESS_KEY not configured' };
  }
  
  try {
    const url = new URL('https://api.unsplash.com/search/photos');
    url.searchParams.set('query', query);
    url.searchParams.set('per_page', Math.min(limit, 30));
    url.searchParams.set('orientation', 'landscape');
    
    const response = await fetch(url.toString(), {
      headers: {
        'Authorization': `Client-ID ${apiKey}`,
        'Accept-Version': 'v1'
      }
    });
    
    if (!response.ok) {
      return { results: [], error: `Unsplash API error: ${response.status}` };
    }
    
    const data = await response.json();
    
    return {
      results: data.results.map(photo => ({
        id: photo.id,
        source: 'unsplash',
        url: photo.urls.regular,
        thumbnail: photo.urls.thumb,
        width: photo.width,
        height: photo.height,
        alt: photo.alt_description || photo.description || 'Unsplash photo',
        photographer: photo.user.name,
        photographerUrl: photo.user.links.html,
        license: 'Unsplash License',
        licenseUrl: 'https://unsplash.com/license',
        tags: photo.tags?.map(t => t.title) || [],
        color: photo.color
      })),
      total: data.total,
      totalPages: data.total_pages
    };
  } catch (error) {
    return { results: [], error: error.message };
  }
}

export async function validate(asset) {
  // Check if asset has required fields for attribution
  const required = ['id', 'photographer', 'photographerUrl', 'license', 'licenseUrl'];
  const missing = required.filter(field => !asset[field]);
  
  return {
    valid: missing.length === 0,
    missing,
    license: 'Unsplash License (free commercial use, no attribution required but appreciated)',
    attribution: asset.photographer ? `Photo by ${asset.photographer} on Unsplash` : 'Photo on Unsplash'
  };
}

export const metadata = {
  name: 'Unsplash',
  baseUrl: 'https://api.unsplash.com',
  requiresApiKey: true,
  envVar: 'UNSPLASH_ACCESS_KEY',
  rateLimit: 50
};