/* eslint-disable react/jsx-props-no-spreading */
import Home from '@src/pages/components/home/Index';
import About from '@src/pages/components/about/Index';
import Quote from '@src/pages/components/quote/Index';
import Projects from '@src/pages/components/projects/Index';
import Clients from '@src/pages/components/clients/Index';
import CustomHead from '@src/components/dom/CustomHead';

const seo = {
  title: 'Muneeb Rehman — UI/UX Designer × Frontend Developer',
  description: 'Muneeb Rehman is a UI/UX Designer × Frontend Developer based in Lahore, Pakistan. I design thoughtful digital experiences and build the interactions behind them.',
  keywords: [
    'Muneeb Rehman',
    'MR',
    'UI/UX Designer',
    'Frontend Developer',
    'Portfolio',
    'Lahore',
    'Pakistan',
    'User Interface Design',
    'User Experience Design',
    'Wireframing',
    'User Flows',
    'High-Fidelity Prototyping',
    'Figma',
    'Adobe XD',
    'HTML',
    'CSS',
    'JavaScript',
    'Bootstrap',
    'React',
    'Adobe Photoshop',
    'Adobe Illustrator',
    'AI Tools and Prompt Engineering',
    'Generative AI',
    'SEO Fundamentals',
  ],
};

function Page() {
  return (
    <>
      <CustomHead {...seo} />
      <Home />
      <About />
      <Clients />
      <Quote />
      <Projects />
    </>
  );
}

export default Page;
