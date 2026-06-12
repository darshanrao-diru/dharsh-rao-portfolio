import Head from 'next/head';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Head>
        <title>Senior Frontend Developer | AI Integration Specialist</title>
        <meta
          name="description"
          content="Portfolio showcasing 8+ years of frontend development expertise with Gen AI integration capabilities."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Senior Frontend Developer | AI Integration Specialist" />
        <meta
          property="og:description"
          content="Portfolio showcasing 8+ years of frontend development expertise"
        />
      </Head>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
