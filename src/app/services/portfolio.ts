import { Injectable } from '@angular/core';

export interface PersonalInfo {
  full_name: string;
  title: string;
  age: number;
  nationality: string;
  location: string;
  email: string;
  phone: string;
}

export interface AboutInfo {
  short_description: string;
}

export interface Language {
  language: string;
  level: string;
}

export interface Skills {
  backend: string[];
  frontend: string[];
  mobile: string[];
  databases: string[];
  tools: string[];
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  location: string;
  projects: Project[];
}

export interface Project {
  name: string;
  description: string[];
  technologies: string[];
}

export interface PortfolioProject {
  title: string;
  category: string;
  stack: string[];
}

export interface Education {
  degree: string;
  school: string;
  period?: string;
  year?: string;
  specialization?: string;
}

export interface SocialLinks {
  github: { username: string; url: string };
  linkedin: { name: string };
  facebook: { name: string };
}

@Injectable({ providedIn: 'root' })
export class PortfolioService {

  readonly personal: PersonalInfo = {
    full_name: 'Niriantsoa Serge Antonio RAKOTOMALALA',
    title: 'Développeur d\'Application Back-End',
    age: 24,
    nationality: 'Malgache',
    location: 'Antananarivo, Madagascar',
    email: 'antonioniriantsoarakotomalala@gmail.com',
    phone: '+261 38 47 393 37'
  };

  readonly about: AboutInfo = {
    short_description: `Étudiant en informatique passionné par le développement d'applications,
      spécialisé dans les technologies Java, Spring Boot et développement Web.
      Persévérant, assidu et curieux, motivé par les défis techniques et l'innovation.
      Expérience sur des projets métiers, CRM, gestion d'habilitations,
      suivi de consultants et gestion documentaire.`
  };

  readonly languages: Language[] = [
    { language: 'Malgache', level: 'Natif' },
    { language: 'Français', level: 'DELF 75/100' },
    { language: 'Anglais', level: 'Intermédiaire' }
  ];

  readonly skills: Skills = {
    backend: ['Java', 'Spring Boot', 'Thymeleaf', 'MVC', '.NET MVC (C#)'],
    frontend: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
    mobile: ['Flutter'],
    databases: ['PostgreSQL', 'Oracle XE', 'MySQL'],
    tools: ['Git', 'GitLab', 'GitHub']
  };

  readonly softSkills: string[] = [
    'Persévérant', 'Assidu', 'Curieux', 'Autodiscipliné', 'Compréhensif', 'Proactif'
  ];

  readonly experience: Experience[] = [
    {
      company: 'RELIA Consulting',
      position: 'Développeur Stagiaire',
      period: 'Janvier 2026 - Présent',
      location: 'Antananarivo, Madagascar',
      projects: [
        {
          name: 'Banque de CV et Classification',
          description: [
            'Gestion d\'une banque de CV',
            'Classification par catégories personnalisables',
            'Classification par compétences personnalisables'
          ],
          technologies: ['Java', 'Spring Boot', 'MVC', 'Thymeleaf']
        },
        {
          name: 'CRM Prospect vers Client',
          description: [
            'Gestion d\'entreprise',
            'Gestion d\'opportunités',
            'Gestion de tâches'
          ],
          technologies: ['Java', 'Spring Boot', 'MVC', 'Thymeleaf']
        },
        {
          name: 'Gestion des Rapports Consultants',
          description: [
            'Gestion des rapports',
            'Validation des rapports',
            'Gestion des consultants',
            'Suivi d\'activités',
            'Gestion de facturation'
          ],
          technologies: ['Java', 'Spring Boot', 'MVC', 'Thymeleaf']
        }
      ]
    },
    {
      company: 'Caisse d\'Épargne de Madagascar (CEM)',
      position: 'Développeur Stagiaire',
      period: 'Septembre 2025 - Décembre 2025',
      location: 'Antananarivo, Madagascar',
      projects: [
        {
          name: 'Système de Gestion d\'Habilitation',
          description: [
            'Gestion des habilitations des employés',
            'Administration des droits d\'accès'
          ],
          technologies: ['C#', '.NET MVC', 'Oracle XE']
        }
      ]
    },
    {
      company: 'Bureau de Douane Antsirabe',
      position: 'Développeur Stagiaire',
      period: '2023 - 2024',
      location: 'Antsirabe, Madagascar',
      projects: [
        {
          name: 'Gestion des Courriers',
          description: [
            'Enregistrement des courriers',
            'Suivi des courriers',
            'Gestion des déplacements',
            'Gestion des courriers électroniques et manuels'
          ],
          technologies: ['Spring Boot', 'Angular', 'Flutter']
        }
      ]
    }
  ];

  readonly portfolioProjects: PortfolioProject[] = [
    {
      title: 'CV Bank & Classification Platform',
      category: 'Enterprise Application',
      stack: ['Java', 'Spring Boot', 'Thymeleaf', 'PostgreSQL']
    },
    {
      title: 'CRM Prospect Management',
      category: 'CRM',
      stack: ['Java', 'Spring Boot', 'Thymeleaf']
    },
    {
      title: 'Consultant Reporting System',
      category: 'Business Management',
      stack: ['Java', 'Spring Boot', 'Thymeleaf']
    },
    {
      title: 'CEM Habilitation Management',
      category: 'Banking',
      stack: ['C#', '.NET MVC', 'Oracle XE']
    },
    {
      title: 'Customs Mail Tracking System',
      category: 'Government',
      stack: ['Spring Boot', 'Angular', 'Flutter']
    }
  ];

  readonly education: Education[] = [
    {
      degree: 'Master I Sciences de Donnée et Intelligence Artificielle',
      school: 'EMIT Fianarantsoa',
      period: '2024 - 2025'
    },
    {
      degree: 'Licence Professionnelle',
      school: 'EMIT Fianarantsoa',
      year: '2025',
      specialization: 'Développement d\'Application Intranet et Internet'
    },
    {
      degree: 'Licence Informatique',
      school: 'EMIT Fianarantsoa',
      period: '2021 - 2024'
    },
    {
      degree: 'Baccalauréat',
      school: 'Lycée Privé Saint Joseph Antsirabe',
      year: '2020'
    }
  ];

  readonly socialLinks: SocialLinks = {
    github: { username: 'AntonioRak54', url: 'https://github.com/AntonioRak54' },
    linkedin: { name: 'Antonio Niriantsoa Rakotomalala' },
    facebook: { name: 'Antonio Rak' }
  };
}
