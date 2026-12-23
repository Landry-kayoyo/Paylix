import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/legal', '/privacy', '/login', '/forgot-password'],
        disallow: ['/platform', '/school', '/accountant', '/parent', '/account', '/api', '/update-password', '/unauthorized'],
      },
    ],
  }
}
