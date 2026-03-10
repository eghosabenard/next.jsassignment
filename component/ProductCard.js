import Image from 'next/image';
import styles from '../styles/ProjectCard.module.css';

export default function ProjectCard({ title, description, image, link }) {
  return (
    <div className={styles.card}>
      <Image src={image} alt={title} width={300} height={200} />
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={link} target="_blank" rel="noopener noreferrer">View Project</a>
    </div>
  );
}