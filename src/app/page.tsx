import Hero from '@/components/Hero';
import Services from '@/components/Services';
import FeaturedProjects from '@/components/FeaturedProjects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <Services />
      <FeaturedProjects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
