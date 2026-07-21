import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.scss']
})
export class SkillsComponent implements AfterViewInit {
  @ViewChild('skillsSection') sectionRef!: ElementRef;

  categories = [
    {
      key: 'backend',
      label: 'Backend',
      color: '#F89820'
    },
    {
      key: 'frontend',
      label: 'Frontend',
      color: '#DD0031'
    },
    {
      key: 'mobile',
      label: 'Mobile',
      color: '#02569B'
    },
    {
      key: 'databases',
      label: 'Bases de données',
      color: '#336791'
    },
    {
      key: 'tools',
      label: 'Outils',
      color: '#F05032'
    }
  ];

  constructor(public portfolio: PortfolioService) {}

  getSkills(key: string): string[] {
    return (this.portfolio.skills as any)[key] || [];
  }

  ngAfterViewInit() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.sectionRef.nativeElement.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(this.sectionRef.nativeElement);
  }
}
