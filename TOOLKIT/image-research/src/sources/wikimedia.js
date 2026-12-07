/**
 * Wikimedia Commons Source Adapter
 * Searches and evaluates images from Wikimedia Commons API
 */

export async function search(options) {
  const { query, limit } = options;

  try {
    const url = new URL('https://commons.wikimedia.org/w/api.php');
    url.searchParams.set('action', 'query');
    url.searchParams.set('format', 'json');
    url.searchParams.set('list', 'search');
    url.searchParams.set('srsearch', `${query} filetype:bitmap`);
    url.searchParams.set('srlimit', Math.min(limit, 50));
    url.searchParams.set('srprop', 'size|timestamp|snippet');

    const response = await fetch(url.toString());

    if (!response.ok) {
      return { results: [], error: `Wikimedia API error: ${response.status}` };
    }

    const data = await response.json();

    // Get image info for each result
    const imageIds = data.query.search.map(item => item.title);
    const infoUrl = new URL('https://commons.wikimedia.org/w/api.php');
    infoUrl.searchParams.set('action', 'query');
    infoUrl.searchParams.set('format', 'json');
    infoUrl.searchParams.set('titles', imageIds.join('|'));
    infoUrl.searchParams.set('prop', 'imageinfo');
    infoUrl.searchParams.set('iiprop', 'url|size|mime|extmetadata');
    infoUrl.searchParams.set('iiurlwidth', '800');

    const infoResponse = await fetch(infoUrl.toString());
    const infoData = await infoResponse.json();

    const results = [];
    for (const page of Object.values(infoData.query.pages)) {
      if (page.imageinfo && page.imageinfo[0]) {
        const info = page.imageinfo[0];
        const ext = info.extmetadata || {};

        results.push({
          id: page.pageid.toString(),
          source: 'wikimedia',
          url: info.url,
          thumbnail: info.thumburl || info.url,
          width: info.width,
          height: info.height,
          title: page.title.replace('File:', ''),
          creator: ext.Artist?.value || ext.Creator?.value || 'Unknown',
          creatorUrl: ext.Artist?.value
            ? `https://commons.wikimedia.org/wiki/User:${ext.Artist.value}`
            : null,
          license: ext.LicenseShortName?.value || ext.License?.value || 'Unknown',
          licenseUrl:
            ext.LicenseUrl?.value || 'https://commons.wikimedia.org/wiki/Commons:Licensing',
          tags: ext.Categories?.value?.split('|').map(c => c.trim()) || [],
          attribution:
            ext.Credit?.value || `${page.title} (${ext.LicenseShortName?.value || 'CC'})`,
        });
      }
    }

    return { results, total: results.length, totalPages: 1 };
  } catch (error) {
    return { results: [], error: error.message };
  }
}

export async function validate(asset) {
  const required = ['id', 'license', 'licenseUrl', 'url'];
  const missing = required.filter(field => !asset[field]);

  // Wikimedia uses various free licenses
  const freeLicenses = ['cc0', 'cc-by', 'cc-by-sa', 'gfdl', 'pd'];
  const isFree = freeLicenses.some(l => asset.license?.toLowerCase().includes(l));

  return {
    valid: missing.length === 0 && isFree,
    missing,
    license: asset.license,
    licenseUrl: asset.licenseUrl,
    attribution: asset.attribution,
  };
}

export const metadata = {
  name: 'Wikimedia Commons',
  baseUrl: 'https://commons.wikimedia.org/w/api.php',
  requiresApiKey: false,
  rateLimit: 500,
};
