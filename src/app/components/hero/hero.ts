import {
  Component,
  OnInit,
  ElementRef,
  ViewChild,
  AfterViewInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio';
import gsap from 'gsap';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss']
})
export class HeroComponent implements AfterViewInit {
  @ViewChild('heroTitle') titleRef!: ElementRef;
  @ViewChild('heroSubtitle') subtitleRef!: ElementRef;
  @ViewChild('heroCta') ctaRef!: ElementRef;
  @ViewChild('heroInfo') infoRef!: ElementRef;

  typedText = '';
  private fullText = '';
  private charIndex = 0;

  constructor(public portfolio: PortfolioService) {
    this.fullText = portfolio.personal.title;
  }

  ngAfterViewInit() {
    this.animateEntry();
    setTimeout(() => this.typeWriter(), 1200);
  }

  private animateEntry() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from(this.titleRef.nativeElement, {
      y: 80,
      opacity: 0,
      duration: 1
    })
    .from(this.subtitleRef.nativeElement, {
      y: 40,
      opacity: 0,
      duration: 0.8
    }, '-=0.5')
    .from(this.ctaRef.nativeElement.children, {
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6
    }, '-=0.4')
    .from(this.infoRef.nativeElement.children, {
      x: -20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.5
    }, '-=0.3');
  }

  private typeWriter() {
    if (this.charIndex < this.fullText.length) {
      this.typedText += this.fullText.charAt(this.charIndex);
      this.charIndex++;
      setTimeout(() => this.typeWriter(), 50 + Math.random() * 40);
    }
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  downloadCV() {
    const link = document.createElement('a');
    link.href = 'assets/cv-antonio.pdf';
    link.download = 'CV_Antonio_Rakotomalala.pdf';
    link.click();
  }
}
