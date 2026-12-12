import { publicServiceCatalog } from '../data/publicServiceCatalog.js';
import { organizationId, SITE_URL } from './siteIdentity.js';

export function englishPageSchema(path, canonical, title, description) {
  const types = { '/about/': 'AboutPage', '/contact/': 'ContactPage', '/services/': 'CollectionPage', '/portfolio/': 'CollectionPage' };
  const page = {
    '@type': types[path] || 'WebPage', '@id': canonical + '#webpage',
    url: canonical, name: title, description, inLanguage: 'en-EG', about: { '@id': organizationId },
  };
  if (path.startsWith('/services/') && path !== '/services/') page.mainEntity = { '@id': canonical + '#service' };
  if (path === '/services/') {
    page.mainEntity = {
      '@type': 'ItemList',
      itemListElement: publicServiceCatalog.map((service, index) => ({
        '@type': 'ListItem', position: index + 1, name: service.en.pageHeading,
        url: SITE_URL + '/en/services/' + service.slug + '/',
      })),
    };
  }
  return page;
}
