// Single source of truth for public site data.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yara-jaber-portfolio.vercel.app'
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim().replace(/^\+/, '')

export const site = {
  name: 'Yara Hamed Jaber',
  email: 'yara.5jaber@gmail.com',
  linkedin: 'https://linkedin.com/in/yara-jaber-07430b377',
  github: 'https://github.com/yara5jaber-debug',
  whatsapp: whatsappNumber && /^[1-9]\d{6,14}$/.test(whatsappNumber) ? `https://wa.me/${whatsappNumber}` : 'https://wa.me/972567073045',
  cv: '/files/Yara-Hamed-Jaber-CV.pdf',

  ogImage: '/images/og-yara-jaber-v2.png',

  // To change your portrait: put the new file in /public/images and edit `src` below. Nothing else needs to change.
  // `focus` is CSS object-position: which part of the photo stays visible when it is cropped.
  portrait: {
    src: '/images/yara-hero-profile.webp',
    focus: '50% 25%',
  },
} as const
