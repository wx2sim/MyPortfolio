import Home from '@src/pages/components/home/Index';
import About from '@src/pages/components/about/Index';
import Quote from '@src/pages/components/quote/Index';
import Projects from '@src/pages/components/projects/Index';
import Career from '@src/pages/components/career/Index';
import CustomHead from '@src/components/dom/CustomHead';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import translations from '@src/constants/translations';

const baseKeywords = [
  'WASS',
  'Wassim Mahdjoubi',
  'Full Stack',
  'Software Engineer',
  'Portfolio',
  'Web Development',
  'React Developer',
  'Developer',
  'Web Applications',
  'Responsive Design',
  'Progressive Web Apps',
  'Algeria',
  'JavaScript',
  'Typescript',
  'Next.js',
  'React',
  'React Native',
  'Electron js',
  'HTML',
  'CSS',
];

function Page() {
  const [language] = useStore(useShallow((state) => [state.language]));
  const t = translations[language].seo;

  return (
    <>
      <CustomHead
        title={t.title}
        description={t.description}
        keywords={baseKeywords}
      />
      <Home />
      <About />
      <Career />
      <Quote />
      <Projects />
    </>
  );
}

export default Page;
