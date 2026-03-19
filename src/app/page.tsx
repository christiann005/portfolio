import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// ⚠️ CAMBIA ESTO por tu usuario de GitHub
const GITHUB_USERNAME = 'christiann005';

export default function Home() {
  return (
    <main className="bg-slate-900 min-h-screen">
      <Header />
      <Hero username={GITHUB_USERNAME} />
      <About username={GITHUB_USERNAME} />
      <Skills />
      <Projects username={GITHUB_USERNAME} />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
