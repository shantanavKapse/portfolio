import Hero from '@/components/Hero';
import Services from '@/components/Services';
import FeaturedProjects from '@/components/FeaturedProjects';
import Experience from '@/components/Experience';
import Articles from '@/components/Articles';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { getDevToArticles } from '@/lib/devto';

export default async function Home() {
  const articles = await getDevToArticles('shantanavkapse73', 4);

  return (
    <main className="w-full">
      <Hero />
      <Services />
      <FeaturedProjects />
      <Experience />
      <Articles articles={articles} />
      <Contact />
      <Footer />
    </main>
  );
}
