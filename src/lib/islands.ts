import type { IslandRegistry } from '@tinacms/astro/experimental';
import { getConfig, getPage, PAGE_COLLECTION } from './data';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import HomeBody from '../components/pages/HomeBody.astro';
import AboutBody from '../components/pages/AboutBody.astro';
import ServicesBody from '../components/pages/ServicesBody.astro';
import AuctionsFundraisingBody from '../components/pages/AuctionsFundraisingBody.astro';
import AudioVisualBody from '../components/pages/AudioVisualBody.astro';
import DjServicesBody from '../components/pages/DjServicesBody.astro';
import EventFundraisingConsultingBody from '../components/pages/EventFundraisingConsultingBody.astro';
import McBody from '../components/pages/McBody.astro';
import NewsBody from '../components/pages/NewsBody.astro';
import TestimonialsBody from '../components/pages/TestimonialsBody.astro';
import VirtualFundraisingBody from '../components/pages/VirtualFundraisingBody.astro';
import ContactBody from '../components/pages/ContactBody.astro';

const pageIslands = (slug: string, component: any) => ({
  [`page-${slug}`]: {
    fetch: () => getPage(slug),
    component,
    wrapper: { tag: 'div' },
    propsFromData: (data: any) => ({ data: data?.data?.[PAGE_COLLECTION[slug]] }),
  },
});

export const islands: IslandRegistry = {
  header: {
    fetch: () => getConfig(),
    component: Header,
    wrapper: { tag: 'header', className: 'site-header' },
    propsFromData: (data: any, params: URLSearchParams) => ({
      config: data?.data?.config,
      pageId: params.get('page') ?? undefined,
    }),
  },
  footer: {
    fetch: () => getConfig(),
    component: Footer,
    wrapper: { tag: 'footer', className: 'site-footer' },
    propsFromData: (data: any) => ({ config: data?.data?.config }),
  },
  ...pageIslands('home', HomeBody),
  ...pageIslands('about', AboutBody),
  ...pageIslands('services', ServicesBody),
  ...pageIslands('auctions-fundraising', AuctionsFundraisingBody),
  ...pageIslands('audio-visual', AudioVisualBody),
  ...pageIslands('dj-services', DjServicesBody),
  ...pageIslands('event-fundraising-consulting', EventFundraisingConsultingBody),
  ...pageIslands('mc', McBody),
  ...pageIslands('news', NewsBody),
  ...pageIslands('testimonials', TestimonialsBody),
  ...pageIslands('virtual-fundraising', VirtualFundraisingBody),
  ...pageIslands('contact', ContactBody),
};
