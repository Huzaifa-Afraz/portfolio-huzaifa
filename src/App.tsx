import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Services } from '@/components/sections/Services';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';
import { FAQ } from '@/components/sections/FAQ';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Experience />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
