/**
 * Openverse (Creative Commons) Source Adapter
 * Searches and evaluates images from Openverse API
 */

export async function search(options) {
  const { query, limit } = options;
  
  try {
    const url = new URL('https://api.openverse.org/v1/images');
    url.searchParams.set('q', query);
    url.searchParams.set('page_size', Math.min(limit, 500));
    url.searchParams.set('license', 'cc0,cc-by,cc-by-sa'); // Free licenses only
    
    const response = await fetch(url.toString());
    
    if (!response.ok) {
      return { results: [], error: `Openverse API error: ${response.status}` };
    }
    
    const data = await response.json();
    
    return {
      results: data.results.map(item => ({
        id: item.id,
        source: 'openverse',
        url: item.url,
        thumbnail: item.thumbnail,
        width: item.width,
        height: item.height,
        title: item.title || 'Openverse image',
        creator: item.creator,
        creatorUrl: item.creator_url,
        license: item.license,
        licenseUrl: item.license_url,
        licenseVersion: item.license_version,
        tags: item.tags?.map(t => t.name) || [],
        attribution: item.attribution
      })),
      total: data.total_results,
      totalPages: Math.ceil(data.total_results / 500)
    };
  } catch (error) {
    return { results: [], error: error.message };
  }
}

export async function validate(asset) {
  const required = ['id', 'license', 'licenseUrl', 'url'];
  const missing = required.filter(field => !asset[field]);
  
  // Check license is free
  const freeLicenses = ['cc0', 'cc-by', 'cc-by-sa', 'pdm'];
  const isFree = freeLicenses.some(l => asset.license?.toLowerCase().includes(l));
  
  return {
    valid: missing.length === 0 && isFree,
    missing,
    license: asset.license,
    licenseUrl: asset.licenseUrl,
    attribution: asset.attribution || (asset.creator ? `${asset.title} by ${asset.creator} (${asset.license})` : 'Openverse image')
  };
}

export const metadata = {
  name: 'Openverse',
  baseUrl: 'https://api.openverse.org/v1',
  requiresApiKey: false,
  rateLimit: 1000
};