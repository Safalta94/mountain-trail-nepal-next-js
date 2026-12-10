import type { MetadataRoute } from 'next'

import { BASE_URL } from '@/lib/config'
import { getAllItinerarySlugs } from '@/lib/api/itinerary'
import { getAllServiceSlugs } from '@/lib/api/service'
import { getAllBlogSlugs } from '@/lib/api/single-blog'

// One failing fetcher returns [] so it can't break the whole sitemap.
async function safe(fn: () => Promise<string[]>): Promise<string[]> {
    try {
        return await fn()
    } catch {
        return []
    }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [services, itineraries, posts] = await Promise.all([
        safe(getAllServiceSlugs),
        safe(getAllItinerarySlugs),
        safe(getAllBlogSlugs),
    ])

    const url = (path: string) => `${BASE_URL.replace(/\/$/, '')}${path}`

    return [
        { url: url('/'), changeFrequency: 'daily', priority: 1 },
        { url: url('/blogs'), changeFrequency: 'weekly', priority: 0.6 },
        { url: url('/contact'), changeFrequency: 'monthly', priority: 0.5 },
        { url: url('/faq'), changeFrequency: 'monthly', priority: 0.5 },
        { url: url('/about-us/our-story'), changeFrequency: 'monthly', priority: 0.5 },
        { url: url('/about-us/team'), changeFrequency: 'monthly', priority: 0.4 },
        { url: url('/about-us/why-choose-us'), changeFrequency: 'monthly', priority: 0.4 },
        { url: url('/about-us/responsible-tourism'), changeFrequency: 'monthly', priority: 0.4 },
        { url: url('/about-us/traveler-reviews'), changeFrequency: 'weekly', priority: 0.4 },
        ...services.map((slug) => ({
            url: url(`/${slug}`),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        })),
        ...itineraries.map((slug) => ({
            url: url(`/${slug}`),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        })),
        ...posts
            .filter((slug) => slug !== 'placeholder')
            .map((slug) => ({
                url: url(`/blog/${slug}`),
                changeFrequency: 'monthly' as const,
                priority: 0.5,
            })),
    ]
}