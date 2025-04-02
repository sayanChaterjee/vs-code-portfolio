import React from 'react';
import { frontendSkills, backendSkills, databaseSkills, devopsSkills, mlDataSkills, programmingLanguages, web3Languages } from '@/public/skills/index';
import Image from 'next/image';
import styles from '@/styles/skills.module.css';

const Skills = () => {
  const renderSkillCategory = (title: string, skills: { name: string; logo: string; alt: string }[]) => (
    <div className={styles.category}>
      <h2 className={styles.categoryTitle}>{title}</h2>
      <div className={styles.skillsGrid}>
        {skills.map((skill) => (
          <div
            key={skill.name}
            className={styles.skillCard}
          >
            <Image 
              src={skill.logo} 
              alt={skill.alt} 
              width={50} 
              height={50} 
              className={styles.skillIcon} 
            />
            <span className={styles.skillName}>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={styles.mainTitle}>Technical Skills</h1>
        
        {renderSkillCategory("Frontend Development", frontendSkills)}
        {renderSkillCategory("Backend Development", backendSkills)}
        {renderSkillCategory("Database Technologies", databaseSkills)}
        {renderSkillCategory("DevOps & Tools", devopsSkills)}
        {renderSkillCategory("Machine Learning & Data Science", mlDataSkills)}
        {renderSkillCategory("Programming Languages", programmingLanguages)}
        {renderSkillCategory("Web3", web3Languages)}
      </div>
    </section>
  );
};

export default Skills;