/* eslint-disable react/jsx-props-no-spreading */
import Hero from '@src/pages/about/components/hero/Hero';
import Overview from '@src/pages/about/components/overview/Overview';
import Services from '@src/pages/about/components/services/Services';
import Process from '@src/pages/about/components/process/Process';
import CustomHead from '@src/components/dom/CustomHead';

const seo = {
  title: 'Muneeb Rehman — About',
  description: 'Learn more about Muneeb Rehman, a UI/UX Designer × Frontend Developer based in Lahore, Pakistan.',
  keywords: [
    'Muneeb Rehman',
    'About Muneeb Rehman',
    'UI/UX Designer',
    'Frontend Developer',
    'Lahore Pakistan',
    'UI/UX Design',
    'Frontend Development',
    'Figma',
    'Adobe XD',
    'HTML',
    'CSS',
    'JavaScript',
    'Bootstrap',
    'React',
  ],
};
function Page() {
  return (
    <>
      <CustomHead {...seo} />

      <Hero />
      <Overview />
      <Services />
      <Process />
    </>
  );
}

export default Page;
