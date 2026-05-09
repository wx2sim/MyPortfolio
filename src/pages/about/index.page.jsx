/* eslint-disable react/jsx-props-no-spreading */
import Hero from '@src/pages/about/components/hero/Hero';
import Overview from '@src/pages/about/components/overview/Overview';
import Services from '@src/pages/about/components/services/Services';
import Process from '@src/pages/about/components/process/Process';
import CustomHead from '@src/components/dom/CustomHead';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import translations from '@src/constants/translations';

const seo = {
  title: 'Wassim - About',
  description:
    'My academic background in system engineering, combined with hands-on expertise in modern frameworks, empowers me to solve complex architectural problems efficiently and ensure the successful deployment of your product.',
  keywords: [
    'Wassim',
    'About Wassim Mahdjoubi',
    'About me',
    'Full Stack Software Engineer Journey',
    'Software Engineer Story',
    'Professional Software Engineering',
    'Full Stack Software Engineer Expertise',
    'System Design Skills',
    'Software Engineering Services',
    'Software Design Expertise',
    'Developer Profile',
    'Quality Software Solutions',
  ],
};
function Page() {
  const [language] = useStore(useShallow((state) => [state.language]));
  const t = translations[language].seo;

  return (
    <>
      <CustomHead
        title={t.title}
        description={t.description}
        keywords={seo.keywords}
      />

      <Hero />
      <Overview />
      <Services />
      <Process />
    </>
  );
}

export default Page;
