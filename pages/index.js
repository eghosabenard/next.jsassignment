import Image from 'next/image';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <Image src="/profile.jpg" alt="Profile" width={150} height={150} className={styles.profileImage}/>
        <h1>Hello, I'm Aiden</h1>
        <p>Front-End Developer | React | Next.js</p>
      </section>
    </div>
  );
}