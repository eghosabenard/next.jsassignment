import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio built with Next.js",
      image: "/project1.jpg",
      link: "#"
    },
    {
      title: "E-commerce Store",
      description: "An online store built with React and Stripe",
      image: "/project2.jpg",
      link: "#"
    },
  ];

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Projects</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {projects.map((proj, index) => (
          <ProjectCard key={index} {...proj} />
        ))}
      </div>
    </div>
  );
}