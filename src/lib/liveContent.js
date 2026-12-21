/**
 * Live content store: static data first, replaced when CMS bootstrap succeeds.
 * Keeps the same shapes existing pages already use.
 */

import {
  milestones as staticMilestones,
  partnerLogos as staticPartnerLogos,
  productCategories as staticProductCategories,
  teamMembers as staticTeamMembers,
  testimonials as staticTestimonials,
} from '../data/catalog';
import { newsArticles as staticArticles } from '../data/articles';
import { serviceDetails as staticServiceDetails, serviceMeta as staticServiceMeta } from '../data/services';

const defaultSettings = {
  office_address: 'Centenary House, 2nd Floor, Ring Road, Westlands, Nairobi',
  business_hours: 'Mon–Fri, 8:00 AM – 5:00 PM EAT',
  phone_primary: '+254 204 211 000',
  phone_mobile: '+254 768 638 806',
  phone_mobile_e164: '254768638806',
  email: 'info@xrxtechnologies.co.ke',
  site_name: 'XRX Technologies',
  tagline: 'Smart Solutions. Focused Expertise.',
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export const live = {
  source: 'static',
  settings: { ...defaultSettings },
  productCategories: clone(staticProductCategories),
  serviceMeta: { ...staticServiceMeta },
  serviceDetails: { ...staticServiceDetails },
  newsArticles: [...staticArticles],
  testimonials: staticTestimonials.map((t) => ({ ...t })),
  partners: staticPartnerLogos.map(([name]) => [name, 'Partner']),
  partnerLogos: staticPartnerLogos,
  teamMembers: staticTeamMembers.map((t) => [...t]),
  milestones: staticMilestones.map((m) => [...m]),
  faqs: [],
  pages: {},
};

function specsToPairs(specs) {
  if (!specs) return [];
  if (Array.isArray(specs)) {
    if (specs.length && Array.isArray(specs[0])) return specs;
    return specs.map((row) => [String(row.label ?? row.key ?? ''), String(row.value ?? '')]);
  }
  if (typeof specs === 'object') {
    return Object.entries(specs).map(([k, v]) => [k, String(v)]);
  }
  return [];
}

function mapCategoriesFromApi(list) {
  const out = {};
  if (!Array.isArray(list)) return out;
  for (const cat of list) {
    if (!cat.slug) continue;
    out[cat.slug] = {
      title: cat.title,
      lead: cat.lead || '',
      topic: cat.topic || cat.title,
      items: (cat.products || []).map((p) => ({
        slug: p.slug,
        name: p.name,
        image: p.image_path || '/images/products/xerox-cq-8900.jpg',
        imageAlt: p.image_alt || p.name,
        partNumber: p.part_number || '',
        summary: p.summary || '',
        specs: specsToPairs(p.specs),
        isSample: Boolean(p.is_sample),
      })),
    };
  }
  return out;
}

function mapServicesFromApi(list) {
  const meta = {};
  const details = {};
  if (!Array.isArray(list)) return { meta, details };
  for (const s of list) {
    if (!s.slug) continue;
    meta[s.slug] = {
      title: s.title,
      topic: s.topic || s.title,
      description: s.description || '',
      image: s.image || '',
      imageAlt: s.image_alt || '',
    };
    details[s.slug] = Array.isArray(s.paragraphs) ? s.paragraphs : [];
  }
  return { meta, details };
}

export function applyBootstrap(payload) {
  if (!payload || typeof payload !== 'object') return 'static';

  if (payload.settings && typeof payload.settings === 'object') {
    live.settings = { ...defaultSettings, ...payload.settings };
  }

  const cats = mapCategoriesFromApi(payload.product_categories);
  if (Object.keys(cats).length) live.productCategories = cats;

  const { meta, details } = mapServicesFromApi(payload.services);
  if (Object.keys(meta).length) {
    live.serviceMeta = meta;
    live.serviceDetails = details;
  }

  if (Array.isArray(payload.posts) && payload.posts.length) {
    live.newsArticles = payload.posts.map((p) => ({
      date: p.published_at ? String(p.published_at).slice(0, 10) : '',
      title: p.title,
      summary: p.summary || '',
      category: p.category || 'News',
      image: p.image_path || '/images/news/placeholder.webp',
      slug: p.slug,
    }));
  }

  if (Array.isArray(payload.testimonials) && payload.testimonials.length) {
    live.testimonials = payload.testimonials.map((t) => ({
      quote: t.quote,
      who: t.who,
    }));
  }

  if (Array.isArray(payload.partners) && payload.partners.length) {
    live.partners = payload.partners.map((p) => [p.name, p.role || '']);
  }

  if (Array.isArray(payload.team) && payload.team.length) {
    live.teamMembers = payload.team.map((t) => [t.role || t.name || 'Team', t.bio || '']);
  }

  if (Array.isArray(payload.milestones) && payload.milestones.length) {
    live.milestones = payload.milestones.map((m) => [m.title, m.text || '']);
  }

  if (Array.isArray(payload.faqs)) {
    live.faqs = payload.faqs.map((f) => ({
      question: f.question,
      answer: f.answer,
      section: f.section || 'support',
    }));
  }

  if (payload.pages && typeof payload.pages === 'object') {
    live.pages = Object.fromEntries(
      Object.entries(payload.pages).map(([slug, page]) => [
        slug,
        {
          title: page.title || '',
          lead: page.lead || '',
          body: page.body || '',
          blocks: page.blocks || null,
        },
      ]),
    );
  }

  live.source = 'cms';
  return 'cms';
}

export function getContact() {
  const s = live.settings;
  return {
    OFFICE_ADDRESS: s.office_address || defaultSettings.office_address,
    BUSINESS_HOURS: s.business_hours || defaultSettings.business_hours,
    PHONE_PRIMARY: s.phone_primary || defaultSettings.phone_primary,
    PHONE_MOBILE: s.phone_mobile || defaultSettings.phone_mobile,
    PHONE_MOBILE_E164: s.phone_mobile_e164 || defaultSettings.phone_mobile_e164,
    EMAIL: s.email || defaultSettings.email,
  };
}
