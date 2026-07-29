import { getAllData } from '@/lib/data'
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Portfolio from './components/Portfolio/Portfolio';
import Showreel from './components/Showreel/Showreel';
import Process from './components/Process/Process';
import About from './components/About/About';
import Testimonials from './components/Testimonials/Testimonials';
import CTASection from './components/CTA/CTASection';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

export default async function Home() {
  let data = null
  try {
    data = await getAllData()
  } catch {}

  return (
    <main>
      <Navbar links={data?.navigationLinks} />
      <Hero studio={data?.studio} />
      <Services services={data?.services} />
      <Portfolio projects={data?.portfolioProjects} />
      <Showreel studio={data?.studio} />
      <Process steps={data?.processSteps} />
      <About strengths={data?.strengths} />
      <Testimonials testimonials={data?.testimonials} clients={data?.clients} />
      <CTASection />
      <Contact />
      <Footer studio={data?.studio} socialLinks={data?.socialLinks} />
    </main>
  );
}
