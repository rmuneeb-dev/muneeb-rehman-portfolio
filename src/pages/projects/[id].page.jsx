import CaseStudyView from '@src/components/caseStudy/CaseStudyView';
import projects from '@src/constants/projects';
import { useMemo } from 'react';

function ProjectCaseStudyPage({ id }) {
  const index = useMemo(() => projects.findIndex((p) => p.id === id), [id]);
  const currentProject = projects[index] || projects[0];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return <CaseStudyView project={currentProject} prevProject={prevProject} nextProject={nextProject} />;
}

export async function getStaticPaths() {
  const paths = projects.map((project) => ({ params: { id: project.id } }));
  return { paths, fallback: false };
}

export async function getStaticProps(context) {
  const { params } = context;
  return { props: { id: params.id } };
}

export default ProjectCaseStudyPage;
