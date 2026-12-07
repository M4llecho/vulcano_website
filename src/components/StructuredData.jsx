import { Helmet } from 'react-helmet-async';
import { ADDRESS, HOURS, PHONES } from '../data/site';

export default function StructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Restaurant",
        "name": "VULCANO - Dinner to Club",
        "image": [
            "https://www.vulcanopontemilvio.com/logo_vulcano.svg"
        ],
        "description": "Vulcano - Cucina con pizza, Cocktail Bar, Terrazza & Eventi a Ponte Milvio, Roma.",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": ADDRESS.street,
            "addressLocality": ADDRESS.city,
            "postalCode": ADDRESS.postalCode,
            "addressCountry": "IT"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 41.9395,
            "longitude": 12.4673
        },
        "url": "https://www.vulcanopontemilvio.com",
        "telephone": PHONES[0].tel,
        "servesCuisine": "Mediterranean",
        "priceRange": "$$",
        "openingHoursSpecification": HOURS
            .filter((h) => h.opens)
            .map((h) => ({
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": h.days,
                "opens": h.opens,
                "closes": h.closes
            }))
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(structuredData)}
            </script>
        </Helmet>
    );
}
