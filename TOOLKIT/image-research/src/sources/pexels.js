/**
 * Pexels Source Adapter
 * Searches and evaluates images from Pexels API
 */

export async function search(options) {
  const { query, limit, apiKey } = options;
  
  if (!apiKey) {
    return { results: [], error: 'PEXELS_API_KEY not configured' };
  }
  
  try {
    const url = new URL('https://api.pexels.com/v1/search');
    url.searchParams.set('query', query);
    url.searchParams.set('per_page', Math.min(limit, 80));
    url.searchParams.set('orientation', 'landscape');
    
    const response = await fetch(url.toString(), {
      headers: {
        'Authorization': apiKey
      }
    });
    
    if (!response.ok) {
      return { results: [], error: `Pexels API error: ${response.status}` };
    }
    
    const data = await response.json();
    
    return {
      results: data.photos.map(photo => ({
        id: photo.id.toString(),
        source: 'pexels',
        url: photo.src.large2x || photo.src.large,
        thumbnail: photo.src.medium,
        width: photo.width,
        height: photo.height,
        alt: photo.alt || 'Pexels photo',
        photographer: photo.photographer,
        photographerUrl: photo.photographer_url,
        license: 'Pexels License',
        licenseUrl: 'https://www.pexels.com/license/',
        tags: photo.tags?.map(t => t.name) || [],
        color: photo.avg_color
      })),
      total: data.total_results,
      totalPages: Math.ceil(data.total_results / 80)
    };
  } catch (error) {
    return { results: [], error: error.message };
  }
}

export async function validate(asset) {
  const required = ['id', 'photographer', 'photographerUrl', 'license', 'licenseUrl'];
  const missing = required.filter(field => !asset[field]);
  
  return {
    valid: missing.length === 0,
    missing,
    license: 'Pexels License (free commercial use, attribution not required)',
    attribution: asset.photographer ? `Photo by ${asset.photographer} on Pexels` : 'Photo on Pexels'
  };
}

export const metadata = {
  name: 'Pexels',
  baseUrl: 'https://api.pexels.com/v1',
  requiresApiKey: true,
  envVar: 'PEXELS_API_KEY',
  rateLimit: 200
};