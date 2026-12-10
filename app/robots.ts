import type { MetadataRoute } from 'next'

import { BASE_URL } from '@/lib/config'

export default function robots(): MetadataRoute.Robots {
    const site = BASE_URL.replace(/\/$/, '')

    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/'],
        },
        sitemap: `${site}/sitemap.xml`,
        host: site,
    }
}