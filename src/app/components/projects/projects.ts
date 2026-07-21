import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss']
})
export class ProjectsComponent implements AfterViewInit {
  @ViewChild('projSection') sectionRef!: ElementRef;
  hoveredIndex: number | null = null;

  categoryColors: Record<string, string> = {
    'Enterprise Application': '#2563EB',
    'CRM': '#7C3AED',
    'Business Management': '#06B6D4',
    'Banking': '#10B981',
    'Government': '#F59E0B'
  };

  constructor(public portfolio: PortfolioService) {}

  getColor(category: string): string {
    return this.categoryColors[category] || '#2563EB';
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
