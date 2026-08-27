import { Service } from '../models/Service.js'
import { NavItem } from '../models/NavItem.js'
import { Project } from '../models/Project.js'

/**
 * Every piece of copy on the site lives here so you can edit words without
 * touching layout code. Text and voice are taken from the
 * "ooo marketing collective" Figma file (branding + content pages).
 */
export const brand = {
  name: 'ooo',
  subtitle: 'marketing collective',
  domain: 'ooomarketing.co',
  email: 'hello@ooomarketing.co', // placeholder — update to your real inbox
  location: 'New York',
  tagline: 'The marketing team behind your business.',
}

// Section links point at "/#id" so they work from any page (on the home page
// they just scroll; from /work they navigate home and then scroll). "Work" is a
// real separate page.
export const navItems = [
  new NavItem('What is ooo', '/#about'),
  new NavItem('Services', '/#services'),
  new NavItem('Work', '/work'),
  new NavItem('Consultation', '/#consultation'),
  new NavItem('Contact', '/#contact'),
]

export const hero = {
  eyebrow: 'there’s a kind of business we like',
  headline: 'the ones that know they can be doing more.',
  tagline: brand.tagline,
  ctaLabel: 'Schedule a consultation',
  ctaHref: '#contact',
}

export const about = {
  heading: 'what is ooo marketing collective ?',
  body:
    'ooo is a marketing collective for modern businesses. A group of ' +
    'specialists working across every essential pillar of marketing, assembled ' +
    'around your business to provide the expertise, consistency, and direction of ' +
    'a dedicated in-house team.',
  fitHeadline: 'If this is you.',
  fitSubhead: 'This is ooo marketing collective.',
}

export const servicesSection = {
  heading: 'what does the ooo team handle ?',
  services: [
    new Service('Brand & Marketing', 'Positioning, messaging, and campaigns that make the brand unmistakable.'),
    new Service('Social Media & Content', 'A consistent voice and content engine across every platform that matters.'),
    new Service('Paid Ads & Performance', 'Media buying and optimisation focused on measurable return.'),
    new Service('Creative Direction', 'Art direction and design that keeps every touchpoint on-brand.'),
    new Service('Web Design & AI Development', 'Modern sites and AI-powered tools built to convert.'),
  ],
}

export const consultation = {
  intro: 'Every business has their own goals, opportunities, and challenges.',
  invite: 'Let’s sit down.',
  body: 'Learn about your business, and explore where it could go next.',
  cta: 'Schedule a consultation with ooo.',
}

export const contact = {
  eyebrow: 'let’s talk business..',
  heading: 'Tell us about your business.',
  body: 'Share a few details and the ooo team will be in touch to arrange your consultation.',
  successTitle: 'Thank you.',
  successBody: 'Your message is with the ooo team — we’ll be in touch shortly.',
}

/**
 * Imagery pulled from the Figma content page (stored in public/images).
 * Referenced by absolute path so Vite serves them from /images/*.
 */
export const media = {
  workspace: '/images/workspace.jpg',       // editorial desk / workspace shot (no text)
  campaign: '/images/campaign.jpg',          // collage: "the one's that know they can be doing more"
  ifThisIsYou: '/images/if-this-is-you.jpg', // subway shot: "if this is you. this is ooo"
}

/**
 * The /work portfolio page. Each Project renders as its own section: a heading
 * block, then a masonry grid of that project's photos and videos.
 *
 * Media entries carry their real pixel `width`/`height` so the grid can reserve
 * space before anything loads. Add another `new Project(...)` to grow the page.
 */
export const portfolio = {
  eyebrow: 'selected work',
  heading: 'Work we’re proud of.',
  intro:
    'Brand campaigns, content, and creative direction — built end to end, ' +
    'from the first idea through to the final cut.',
  projects: [
    new Project({
      title: 'PRÉS — Protein Coffee',
      category: 'Brand Campaign · NYC',
      year: '2025',
      blurb:
        'A full editorial campaign shot across New York for PRÉS protein coffee — ' +
        'lifestyle, product, and print, tied together into one daily-ritual ' +
        'story.',
      media: [
        { src: '/images/work/pres/pres_selects-22.jpg', width: 960, height: 1200 },
        { src: '/images/work/pres/pres_selects-26.jpg', width: 800, height: 1200 },
        { src: '/images/work/pres/pres_selects-36.jpg', width: 800, height: 1200 },
        { src: '/images/work/pres/pres_selects-63.jpg', width: 960, height: 1200 },
        { src: '/images/work/pres/pres_selects-40-1.jpg', width: 800, height: 1200 },
        { src: '/images/work/pres/pres_selects-54.jpg', width: 800, height: 1200 },
      ],
    }),
    new Project({
      title: 'AARMY × PRÉS',
      category: 'Brand Activation · NYC',
      year: '2025',
      blurb:
        'PRÉS on the floor at AARMY — product, portraits, and the energy of the ' +
        'room, captured live across a full day of classes.',
      media: [
        { src: '/images/work/arrmy/368a1973.jpg', width: 800, height: 1200 },
        { src: '/images/work/arrmy/368a1611.jpg', width: 800, height: 1200 },
        { src: '/images/work/arrmy/368a1951.jpg', width: 800, height: 1200 },
        { src: '/images/work/arrmy/368a1862.jpg', width: 800, height: 1200 },
        { src: '/images/work/arrmy/368a1922.jpg', width: 800, height: 1200 },
        { src: '/images/work/arrmy/368a2015.jpg', width: 800, height: 1200 },
      ],
    }),
    new Project({
      title: 'LOOT — Alleyway',
      category: 'Campaign · Film & Stills',
      year: '2025',
      blurb:
        'The first LOOT campaign. A streetwear story built around one wall, one ' +
        'crew, and a film cut to match.',
      media: [
        { src: '/videos/work/loot-campaign.mp4', poster: '/images/work/loot/loot-campaign-poster.jpg', width: 870, height: 1440 },
        { src: '/images/work/loot/img_6522.jpg', width: 2000, height: 1987 },
        { src: '/images/work/loot/img_6523.jpg', width: 968, height: 1200 },
        { src: '/images/work/loot/img_6524.jpg', width: 974, height: 1200 },
      ],
    }),
    new Project({
      title: 'SPROUTS × PRÉS',
      category: 'Retail Launch · Social',
      year: '2025',
      blurb:
        'Launch content for PRÉS landing in Sprouts — a vertical teaser and ' +
        'cutdown built for social, plus supporting stills.',
      media: [
        { src: '/videos/work/sprouts-teaser.mp4', poster: '/images/work/sprouts/sprouts-teaser-poster.jpg', width: 1080, height: 1350 },
        { src: '/videos/work/sprouts-cutdown.mp4', poster: '/images/work/sprouts/sprouts-cutdown-poster.jpg', width: 1080, height: 1920 },
        { src: '/images/work/sprouts/img_1574.jpg', width: 2000, height: 1500 },
      ],
    }),
  ],
}
