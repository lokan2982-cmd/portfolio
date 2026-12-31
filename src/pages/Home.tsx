import { Hero } from '../components/Hero';
import { IndustryTicker } from '../components/IndustryTicker';
import { Statistics } from '../components/Statistics';
import { About } from '../components/About';
import { Expertise } from '../components/Expertise';
import { TechnicalSkills } from '../components/TechnicalSkills';
import { Experience } from '../components/Experience';
import { Achievements } from '../components/Achievements';
import { ManufacturingTransformation } from '../components/ManufacturingTransformation';
import { Projects } from '../components/Projects';
import { Certifications } from '../components/Certifications';
import { Education } from '../components/Education';
import { ProfessionalDevelopment } from '../components/ProfessionalDevelopment';
import { Gallery } from '../components/Gallery';
import { ResumeDownload } from '../components/ResumeDownload';
import { Contact } from '../components/Contact';

export function Home() {
  return (
    <main>
      <Hero />
      <IndustryTicker />
      <Statistics />
      <About />
      <Expertise />
      <TechnicalSkills />
      <Experience />
      <Achievements />
      <ManufacturingTransformation />
      <Projects />
      <Certifications />
      <Education />
      <ProfessionalDevelopment />
      <Gallery />
      <ResumeDownload />
      <Contact />
    </main>
  );
}
