import { Helmet } from 'react-helmet-async'

const BASE_URL = 'https://www.416fix2sell.ca'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${BASE_URL}/#organization`,
  name: '416 Fix2Sell',
  description:
    '416 Fix2Sell helps Toronto homeowners renovate and prepare their homes before listing, so they sell for 8–11% more. Pre-sale repairs, kitchen updates, bathrooms, staging, painting, and flooring — $0 upfront on select homes.',
  url: BASE_URL,
  telephone: '+14161234567',
  email: 'info@416fix2sell.ca',
  areaServed: [
    { '@type': 'City', name: 'Toronto' },
    { '@type': 'Neighborhood', name: 'North York' },
    { '@type': 'Neighborhood', name: 'Scarborough' },
    { '@type': 'Neighborhood', name: 'Etobicoke' },
    { '@type': 'Neighborhood', name: 'East York' },
    { '@type': 'Neighborhood', name: 'Leslieville' },
    { '@type': 'Neighborhood', name: 'Roncesvalles' },
    { '@type': 'Neighborhood', name: 'The Annex' },
    { '@type': 'Neighborhood', name: 'Riverdale' },
    { '@type': 'Neighborhood', name: 'Leaside' },
    { '@type': 'Neighborhood', name: 'Forest Hill' },
    { '@type': 'Neighborhood', name: 'Beaches' },
    { '@type': 'AdministrativeArea', name: '416 Toronto' },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '100 King Street West',
    addressLocality: 'Toronto',
    addressRegion: 'ON',
    postalCode: 'M5X 1A9',
    addressCountry: 'CA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 43.6532,
    longitude: -79.3832,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '16:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/416fix2sell',
    'https://www.facebook.com/416fix2sell',
    'https://www.linkedin.com/company/416fix2sell',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Pre-Sale Home Renovation Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Kitchen Renovation & Refresh' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bathroom Remodel' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Interior & Exterior Painting' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Flooring Installation & Refinishing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Home Staging' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Curb Appeal & Landscaping' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Electrical & Plumbing Updates' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Basement Finishing' } },
    ],
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does 416 Fix2Sell do?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '416 Fix2Sell is a Toronto pre-sale renovation company. We renovate and prepare your home before you list it, so you sell for significantly more — typically 8–11% above what you would get listing as-is. We handle everything: kitchen updates, bathrooms, painting, flooring, staging, and curb appeal.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I have to pay upfront for the renovation?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'On select homes, 416 Fix2Sell offers a $0 upfront program where renovation costs are deferred and settled at closing from the proceeds of your home sale. Contact us to see if your home qualifies.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much more can I get for my home after renovation?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'On average, our clients see an 11.4% increase in final sale price compared to listing without renovation. In Toronto\'s 416 market, that often translates to $40,000–$120,000 in additional sale value.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does the renovation take before I can list?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most pre-sale renovation projects are completed in 14–21 days. Minor updates like painting and staging can be done in as few as 5–7 days. We work to your listing timeline.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which Toronto neighbourhoods does 416 Fix2Sell serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '416 Fix2Sell serves all Toronto 416 neighbourhoods including North York, Scarborough, Etobicoke, East York, Leslieville, Roncesvalles, The Annex, Riverdale, Leaside, Forest Hill, The Beaches, and all other Toronto postal codes.',
      },
    },
    {
      '@type': 'Question',
      name: 'What renovations add the most value before selling in Toronto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'In Toronto\'s 416 market, kitchen updates (75–100% ROI), bathroom remodels (65–90% ROI), fresh paint (60–80% ROI), and new flooring consistently deliver the highest returns before listing.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does 416 Fix2Sell work with my real estate agent?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We work directly with your existing real estate agent or can refer you to one of our trusted Toronto agent partners. Our goal is to maximize your sale price, and that works best in coordination with your listing agent.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I get started with 416 Fix2Sell?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Book a free property assessment online or call us at 416-123-4567. We\'ll walk through your home, identify the highest-ROI improvements, and give you a personalized fix strategy within 24 hours.',
      },
    },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Sell Your Toronto Home for More with 416 Fix2Sell',
  description: 'A step-by-step guide to getting the highest sale price for your Toronto home using pre-sale renovation.',
  step: [
    { '@type': 'HowToStep', name: 'Book a Free Assessment', text: 'Contact 416 Fix2Sell for a complimentary property walkthrough. We identify every upgrade that will increase your sale price.' },
    { '@type': 'HowToStep', name: 'Get Your Fix Strategy', text: 'Receive a customized renovation plan with projected ROI for each improvement, based on current Toronto MLS data.' },
    { '@type': 'HowToStep', name: 'We Handle the Work', text: 'Our team manages all trades — kitchen, bath, paint, flooring, staging — so you don\'t have to coordinate a single contractor.' },
    { '@type': 'HowToStep', name: 'List & Sell for More', text: 'Your home lists looking its absolute best. Our clients average 14 days on market and an 11.4% sale price uplift.' },
  ],
}

const SEO = () => (
  <Helmet>
    <title>416 Fix2Sell | Sell Your Toronto Home for More — Pre-Sale Renovation Experts</title>
    <meta
      name="description"
      content="416 Fix2Sell helps Toronto homeowners renovate before listing so they sell for 8–11% more. Pre-sale repairs, staging & upgrades in the 416 — $0 upfront on select homes."
    />
    <link rel="canonical" href={BASE_URL} />

    <meta property="og:title" content="416 Fix2Sell | Sell Your Toronto Home for More" />
    <meta property="og:description" content="Toronto's pre-sale renovation experts. Fix your home first, then sell for 8–11% more. $0 upfront on select homes. Serving all 416 neighbourhoods." />
    <meta property="og:url" content={BASE_URL} />
    <meta property="og:type" content="website" />
    <meta property="og:image" content={`${BASE_URL}/og-image.jpg`} />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="416 Fix2Sell | Sell Your Toronto Home for More" />
    <meta name="twitter:description" content="Fix your home before listing — sell for 8–11% more." />

    <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
  </Helmet>
)

export default SEO
