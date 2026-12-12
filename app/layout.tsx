import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://mohamed-elmohamady.vercel.app'),
  title: 'Mohamed Elmohamady (محمد المحمدي) | Software Engineer, AI & Education',
  description: 'Mohamed Elmohamady (محمد المحمدي) — CTO, software engineer, AI and computer vision practitioner, and technology educator based in Egypt.',
  keywords: ['Mohamed Elmohamady', 'محمد المحمدي', 'محمد المحمدي مهندس برمجيات', 'Mohamed El-Mohamady', 'Software Engineer', 'CTO', 'Computer Vision', 'Artificial Intelligence', 'Technology Educator'],
  openGraph: {
    title: 'Mohamed Elmohamady',
    description: 'Building technology. Shaping minds.',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/portrait.jpg', width: 800, height: 1067, alt: 'Mohamed Elmohamady' }]
  },
  alternates: { canonical: '/' },
  twitter: { card: 'summary', title: 'Mohamed Elmohamady | محمد المحمدي', description: 'Building technology. Shaping minds.' },
  robots: { index: true, follow: true }
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mohamed Elmohamady',
  alternateName: ['محمد المحمدي', 'Mohamed El-Mohamady'],
  url: 'https://mohamed-elmohamady.vercel.app',
  image: 'https://mohamed-elmohamady.vercel.app/portrait.jpg',
  jobTitle: 'CTO & Software Engineer',
  description: 'Software engineer, AI and computer vision practitioner, and technology educator based in Egypt.',
  nationality: 'Egyptian',
  address: { '@type': 'PostalAddress', addressCountry: 'EG' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Cairo University' },
  knowsAbout: ['Software Engineering', 'Artificial Intelligence', 'Computer Vision', 'Python', 'FastAPI'],
  sameAs: ['https://www.linkedin.com/in/mohamedmohamady3/', 'https://github.com/mohamedmohamady188-rgb']
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
    {children}
  </body></html>;
}
