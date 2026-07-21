import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class ContactComponent implements AfterViewInit {
  @ViewChild('contactSection') sectionRef!: ElementRef;

  constructor(public portfolio: PortfolioService) {}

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

  get githubUrl(): string {
    return this.portfolio.socialLinks.github.url;
  }

  get linkedinUrl(): string {
    const name = this.portfolio.socialLinks.linkedin.name;
    return 'https://www.linkedin.com/in/' + name.replace(/\s+/g, '');
  }

  get facebookUrl(): string {
    const name = this.portfolio.socialLinks.facebook.name;
    return 'https://www.facebook.com/' + name.replace(/\s+/g, '');
  }

  get emailUrl(): string {
    return 'mailto:' + this.portfolio.personal.email;
  }

  get phoneUrl(): string {
    return 'tel:+261384739337';
  }
}
