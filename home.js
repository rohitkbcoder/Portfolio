uimport Hero from '@/components/Hero';
import ServicesHighlight from '@/components/ServicesHighlight';
import FeaturedProject from '@/components/FeaturedProject';
import TestimonialSnippet from '@/components/TestimonialSnippet';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center">
      <Hero />
      <ServicesHighlight />
      <FeaturedProject />
      <TestimonialSnippet />
      <CTA />
    </main>
  );
}