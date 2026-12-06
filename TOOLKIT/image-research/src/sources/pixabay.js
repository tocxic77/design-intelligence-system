/**
 * Pixabay Source Adapter
 * Searches and evaluates images from Pixabay API
 */

export async function search(options) {
  const { query, limit, apiKey } = options;
  
  if (!apiKey) {
    return { results: [], error: 'PIXABAY_API_KEY not configured' };
  }
  
  try {
    const url = new URL('https://pixabay.com/api/');
    url.searchParams.set('key', apiKey);
    url.searchParams.set('q', query);
    url.searchParams.set('per_page', Math.min(limit, 200));
    url.searchParams.set('orientation', 'horizontal');
    url.searchParams.set('image_type', 'photo');
    url.searchParams.set('safesearch', 'true');
    
    const response = await fetch(url.toString());
    
    if (!response.ok) {
      return { results: [], error: `Pixabay API error: ${response.status}` };
    }
    
    const data = await response.json();
    
    return {
      results: data.hits.map(photo => ({
        id: photo.id.toString(),
        source: 'pixabay',
        url: photo.largeImageURL,
        thumbnail: photo.previewURL,
        width: photo.imageWidth,
        height: photo.imageHeight,
        alt: photo.tags || 'Pixabay photo',
        photographer: photo.user,
        photographerUrl: photo.userImageURL,
        license: 'Pixabay License',
        licenseUrl: 'https://pixabay.com/service/license-summary/',
        tags: photo.tags.split(', '),
        likes: photo.likes,
        downloads: photo.downloads
      })),
      total: data.totalHits,
      totalPages: Math.ceil(data.totalHits / 200)
    };
  } catch (error) {
    return { results: [], error: error.message };
  }
}

export async function validate(asset) {
  const required = ['id', 'photographer', 'license', 'licenseUrl'];
  const missing = required.filter(field => !asset[field]);
  
  return {
    valid: missing.length === 0,
    missing,
    license: 'Pixabay License (free commercial use, attribution not required)',
    attribution: asset.photographer ? `Image by ${asset.photographer} on Pixabay` : 'Image on Pixabay'
  };
}

export const metadata = {
  name: 'Pixabay',
  baseUrl: 'https://pixabay.com/api/',
  requiresApiKey: true,
  envVar: 'PIXABAY_API_KEY',
  rateLimit: 100
};