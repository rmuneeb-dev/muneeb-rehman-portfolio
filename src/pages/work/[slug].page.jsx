import CaseStudyView from '@src/components/caseStudy/CaseStudyView';
import projects from '@src/constants/projects';
import { useMemo } from 'react';

function WorkCaseStudyPage({ slug }) {
  const index = useMemo(() => projects.findIndex((p) => p.id === slug), [slug]);
  const currentProject = projects[index] || projects[0];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return <CaseStudyView project={currentProject} prevProject={prevProject} nextProject={nextProject} />;
}

export async function getStaticPaths() {
  const paths = projects.map((project) => ({ params: { slug: project.id } }));
  return { paths, fallback: false };
}

export async function getStaticProps(context) {
  const { params } = context;
  return { props: { slug: params.slug } };
}

export default WorkCaseStudyPage;
