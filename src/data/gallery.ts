// Pieces shown in the home page gallery (the tilted 3D wall).
// To add one: put the image in public/images/... and add a line here.
//   project — the case study's file name in src/content/work (the card links there)
//   kind    — 'web' (website page), 'app' (app screen), 'brand' (brand work) or 'clip' (3D mockup video)
//   src     — the image path; for a clip, the video path without .webm/.mp4 (a -poster.jpg must sit beside it)
//   w, h    — the image's size in pixels (only the shape matters)
// Projects marked `hidden: true` are left out automatically.
export type GalleryItem = { project: string; kind: 'web' | 'app' | 'brand' | 'clip'; src: string; w: number; h: number };

export const gallery: GalleryItem[] = [
  { project: 'odara', kind: 'web', src: '/images/odara/landing.webp', w: 2000, h: 1250 },
  { project: 'odara', kind: 'web', src: '/images/odara/shot-1.webp', w: 2000, h: 1250 },
  { project: 'odara', kind: 'web', src: '/images/odara/shot-2.webp', w: 2000, h: 1250 },
  { project: 'odara', kind: 'web', src: '/images/odara/shot-3.webp', w: 2000, h: 1250 },
  { project: 'odara', kind: 'web', src: '/images/odara/eligibility.webp', w: 2000, h: 1250 },
  { project: 'pawsbook', kind: 'web', src: '/images/pawsbook/home.webp', w: 2000, h: 1250 },
  { project: 'pawsbook', kind: 'web', src: '/images/pawsbook/shot-1.webp', w: 2000, h: 1250 },
  { project: 'pawsbook', kind: 'web', src: '/images/pawsbook/shot-2.webp', w: 2000, h: 1250 },
  { project: 'pawsbook', kind: 'web', src: '/images/pawsbook/features.webp', w: 2000, h: 1250 },
  { project: 'pawsbook', kind: 'web', src: '/images/pawsbook/shot-3.webp', w: 2000, h: 1250 },
  { project: 'iafricano', kind: 'app', src: '/images/iafricano/feed.webp', w: 1544, h: 656 },
  { project: 'iafricano', kind: 'app', src: '/images/iafricano/shot-1.webp', w: 2000, h: 1250 },
  { project: 'iafricano', kind: 'app', src: '/images/iafricano/chats.webp', w: 1176, h: 712 },
  { project: 'iafricano', kind: 'app', src: '/images/iafricano/profile.webp', w: 1760, h: 912 },
  { project: 'iafricano', kind: 'app', src: '/images/iafricano/communities.webp', w: 1552, h: 1096 },
  { project: 'iafricano', kind: 'app', src: '/images/iafricano/shot-2.webp', w: 2000, h: 1250 },
  { project: 'iafricano', kind: 'app', src: '/images/gallery/iafricano-explore.webp', w: 780, h: 1688 },
  { project: 'iafricano', kind: 'app', src: '/images/gallery/iafricano-home.webp', w: 780, h: 1688 },
  { project: 'iafricano', kind: 'app', src: '/images/gallery/iafricano-screen-profile.webp', w: 780, h: 1688 },
  { project: 'venu-africa', kind: 'app', src: '/images/venu/trio.webp', w: 1600, h: 1000 },
  { project: 'venu-africa', kind: 'app', src: '/images/venu/ticket.webp', w: 1600, h: 1000 },
  { project: 'venu-africa', kind: 'web', src: '/images/venu/desktop-discover.webp', w: 1440, h: 1540 },
  { project: 'venu-africa', kind: 'app', src: '/images/gallery/venu-discover.webp', w: 780, h: 1688 },
  { project: 'venu-africa', kind: 'app', src: '/images/gallery/venu-event.webp', w: 780, h: 1688 },
  { project: 'venu-africa', kind: 'app', src: '/images/gallery/venu-ticket-screen.webp', w: 780, h: 1688 },
  { project: 'kiki-luxe-strands', kind: 'brand', src: '/images/kiki/logo.webp', w: 1152, h: 844 },
  { project: 'kiki-luxe-strands', kind: 'brand', src: '/images/kiki/mood.webp', w: 1194, h: 834 },
  { project: 'kiki-luxe-strands', kind: 'brand', src: '/images/kiki/packaging-1.webp', w: 1824, h: 578 },
  { project: 'kiki-luxe-strands', kind: 'brand', src: '/images/kiki/pattern.webp', w: 1824, h: 694 },
  { project: 'kiki-luxe-strands', kind: 'brand', src: '/images/kiki/imagery.webp', w: 1824, h: 632 },
  { project: 'vicelle', kind: 'brand', src: '/images/vicelle/billboard.webp', w: 1800, h: 961 },
  { project: 'vicelle', kind: 'brand', src: '/images/vicelle/bag.webp', w: 1800, h: 961 },
  { project: 'vicelle', kind: 'brand', src: '/images/vicelle/labels.webp', w: 1800, h: 961 },
  { project: 'vicelle', kind: 'brand', src: '/images/vicelle/logo.webp', w: 1800, h: 956 },
  { project: 'vicelle', kind: 'brand', src: '/images/vicelle/tags-social.webp', w: 1800, h: 961 },
  { project: 'e-flames-and-flavours', kind: 'brand', src: '/images/eflames/menu-mockup.webp', w: 2400, h: 1350 },
  { project: 'e-flames-and-flavours', kind: 'brand', src: '/images/eflames/signage.webp', w: 1440, h: 787 },
  { project: 'e-flames-and-flavours', kind: 'brand', src: '/images/eflames/takeaway-box.webp', w: 1600, h: 874 },
  { project: 'e-flames-and-flavours', kind: 'brand', src: '/images/eflames/logo.webp', w: 1440, h: 787 },
  { project: 'iafricano', kind: 'clip', src: '/videos/iafricano', w: 1920, h: 1200 },
  { project: 'venu-africa', kind: 'clip', src: '/videos/venu', w: 1920, h: 1200 },
  { project: 'odara', kind: 'clip', src: '/videos/odara', w: 1280, h: 800 },
  { project: 'pawsbook', kind: 'clip', src: '/videos/pawsbook', w: 1280, h: 800 },
];
