/**
 * GitHub Source Adapter
 * Searches for image assets in GitHub repositories (awesome lists, design systems, etc.)
 */

export async function search(options) {
  const { query, limit } = options;
  
  try {
    // Search for repos with design assets, illustrations, etc.
    const url = new URL('https://api.github.com/search/repositories');
    url.searchParams.set('q', `${query} (illustrations OR icons OR assets OR images) stars:>100`);
    url.searchParams.set('sort', 'stars');
    url.searchParams.set('order', 'desc');
    url.searchParams.set('per_page', Math.min(limit, 30));
    
    const headers = {};
    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    
    const response = await fetch(url.toString(), { headers });
    
    if (!response.ok) {
      return { results: [], error: `GitHub API error: ${response.status}` };
    }
    
    const data = await response.json();
    
    return {
      results: data.items.map(repo => ({
        id: repo.id.toString(),
        source: 'github',
        url: repo.html_url,
        thumbnail: null,
        width: 0,
        height: 0,
        title: repo.name,
        description: repo.description,
        creator: repo.owner.login,
        creatorUrl: repo.owner.html_url,
        license: repo.license?.spdx_id || 'Unknown',
        licenseUrl: repo.license?.url || `https://github.com/${repo.full_name}/blob/main/LICENSE`,
        tags: repo.topics || [],
        stars: repo.stargazers_count,
        updated: repo.updated_at
      })),
      total: data.total_count,
      totalPages: Math.ceil(data.total_count / 30)
    };
  } catch (error) {
    return { results: [], error: error.message };
  }
}

export async function validate(asset) {
  // GitHub repos need manual license check
  const required = ['id', 'url', 'license'];
  const missing = required.filter(field => !asset[field]);
  
  return {
    valid: missing.length === 0,
    missing,
    license: asset.license,
    licenseUrl: asset.licenseUrl,
    note: 'GitHub repos require manual license verification. Check LICENSE file in repo.'
  };
}

export const metadata = {
  name: 'GitHub',
  baseUrl: 'https://api.github.com',
  requiresApiKey: false,
  rateLimit: 30  // unauthenticated
};