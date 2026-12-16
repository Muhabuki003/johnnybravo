import { requestWithMetadata } from '@tinacms/astro/data';
import client from '../../tina/__generated__/client';

export const PAGE_COLLECTION: Record<string, string> = {
  home: 'pageHome',
  about: 'pageAbout',
  services: 'pageServices',
  'auctions-fundraising': 'pageAuctionsFundraising',
  'audio-visual': 'pageAudioVisual',
  'dj-services': 'pageDjServices',
  'event-fundraising-consulting': 'pageEventFundraisingConsulting',
  mc: 'pageMc',
  news: 'pageNews',
  testimonials: 'pageTestimonials',
  'virtual-fundraising': 'pageVirtualFundraising',
  contact: 'pageContact',
};

export const getConfig = () =>
  requestWithMetadata(client.queries.config({ relativePath: 'config.json' }));

export const getPage = (slug: string) => {
  const query = PAGE_COLLECTION[slug];
  if (!query) throw new Error(`Unknown page slug: ${slug}`);
  return requestWithMetadata((client.queries as any)[query]({ relativePath: `${slug}.json` }), {
    priority: 'primary',
  });
};
