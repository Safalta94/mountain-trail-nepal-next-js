import type { MetadataRoute } from 'next'

import { BASE_URL } from '@/lib/config'
import { getAllItinerarySlugs } from '@/lib/api/itinerary'
import { getAllServiceSlugs } from '@/lib/api/service'
import { getAllBlogSlugs } from '@/lib/api/single-blog'
import { getAllDestinationSlugs } from '@/lib/api/single-destination'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [services, itineraries, posts, destinations] = await Promise.all([
        getAllServiceSlugs(),
        getAllItinerarySlugs(),
        getAllBlogSlugs(),
        getAllDestinationSlugs(),
    ])

    const url = (path: string) => `${BASE_URL}${path}`

    return [
        { url: url('/'), changeFrequency: 'daily', priority: 1 },
        { url: url('/experiences'), changeFrequency: 'weekly', priority: 0.9 },
        { url: url('/blogs'), changeFrequency: 'weekly', priority: 0.6 },
        { url: url('/contact'), changeFrequency: 'monthly', priority: 0.5 },
        { url: url('/faq'), changeFrequency: 'monthly', priority: 0.5 },
        { url: url('/about-us/our-story'), changeFrequency: 'monthly', priority: 0.5 },
        { url: url('/team'), changeFrequency: 'monthly', priority: 0.4 },
        { url: url('/why-choose-us'), changeFrequency: 'monthly', priority: 0.4 },
        { url: url('/responsible-tourism'), changeFrequency: 'monthly', priority: 0.4 },
        { url: url('/traveler-reviews'), changeFrequency: 'weekly', priority: 0.4 },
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
        ...destinations.map((slug) => ({
            url: url(`/${slug}`),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        })),
        ...posts.map((slug) => ({
            url: url(`/${slug}`),
            changeFrequency: 'monthly' as const,
            priority: 0.5,
        })),
    ]
}
