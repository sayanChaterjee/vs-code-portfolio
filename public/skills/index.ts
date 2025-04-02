import typescriptLogo from './typescript.svg';
import reactLogo from './react.svg';
import tailwindLogo from './tailwindcss.svg';
import sassLogo from './sass.svg';
import nextjsLogo from './nextjs.svg';
import reduxLogo from './redux.svg';

import nodejsLogo from './node-js.svg';
import expressLogo from './express-js.svg';
import jwtLogo from './jwt.svg';

import mongodbLogo from './mongodb.svg';
import postgresqlLogo from './postgresql.svg';
import mysqlLogo from './my-sql.svg';


import dockerLogo from './docker.svg';
import awsLogo from './aws.svg';
import gitLogo from './git.svg';
import githubLogo from './github.svg';

import pytorchLogo from './pytorch.svg';
import tensorflowLogo from './tensorflow.svg';
import numpyLogo from './numpy.svg';
import pandasLogo from './pandas.svg';
import seleniumLogo from './selenium.svg';


import cLogo from './c-programming.svg';
import cppLogo from './c++.svg';
import pythonLogo from './python.svg';

import solidityLogo from './solidity.svg';
import ethereumLogo from './ethereum.svg';


export interface Skill {
  name: string;
  logo: string;
  alt: string;
}

export interface Skill {
  name: string;
  logo: string;
  alt: string;
}

export const frontendSkills: Skill[] = [
  { name: 'TypeScript', logo: typescriptLogo, alt: 'TypeScript Logo' },
  { name: 'React', logo: reactLogo, alt: 'React Logo' },
  { name: 'Tailwind CSS', logo: tailwindLogo, alt: 'Tailwind CSS Logo' },
  { name: 'SASS/SCSS', logo: sassLogo, alt: 'SASS Logo' },
  { name: 'Next.js', logo: nextjsLogo, alt: 'Next.js Logo' },
  { name: 'Redux', logo: reduxLogo, alt: 'Redux Logo' }
];

export const backendSkills: Skill[] = [
  { name: 'Node.js', logo: nodejsLogo, alt: 'Node.js Logo' },
  { name: 'Express', logo: expressLogo, alt: 'Express.js Logo' },
  { name: 'JWT', logo: jwtLogo, alt: 'JWT Logo' },
  { name: 'Python', logo: pythonLogo, alt: 'Python Logo' }
];

export const databaseSkills: Skill[] = [
  { name: 'MongoDB', logo: mongodbLogo, alt: 'MongoDB Logo' },
  { name: 'PostgreSQL', logo: postgresqlLogo, alt: 'PostgreSQL Logo' },
  { name: 'MySQL', logo: mysqlLogo, alt: 'MySQL Logo' }
];

export const devopsSkills: Skill[] = [
  { name: 'Docker', logo: dockerLogo, alt: 'Docker Logo' },
  { name: 'AWS', logo: awsLogo, alt: 'AWS Logo' },
  { name: 'Git', logo: gitLogo, alt: 'Git Logo' },
  { name: 'GitHub', logo: githubLogo, alt: 'GitHub Logo' }
];

export const mlDataSkills: Skill[] = [
  { name: 'PyTorch', logo: pytorchLogo, alt: 'PyTorch Logo' },
  { name: 'TensorFlow', logo: tensorflowLogo, alt: 'TensorFlow Logo' },
  { name: 'NumPy', logo: numpyLogo, alt: 'NumPy Logo' },
  { name: 'Pandas', logo: pandasLogo, alt: 'Pandas Logo' },
  { name: 'Selenium', logo: seleniumLogo, alt: 'Selenium Logo' }
];

export const programmingLanguages: Skill[] = [
  { name: 'C', logo: cLogo, alt: 'C Logo' },
  { name: 'C++', logo: cppLogo, alt: 'C++ Logo' },
  { name: 'Python', logo: pythonLogo, alt: 'Python Logo' }
];

export const web3Languages: Skill[] = [
  { name: 'Solidity', logo: solidityLogo, alt: 'Solidity Logo' },
  { name: 'Ethereum', logo: ethereumLogo, alt: 'ethereum Logo' },
  
];


export const allSkills = {
    frontend: frontendSkills,
    backend: backendSkills,
    database: databaseSkills,
    devops: devopsSkills,
    mlData: mlDataSkills,
    languages: programmingLanguages,
    web3: web3Languages
  };
  export default allSkills;