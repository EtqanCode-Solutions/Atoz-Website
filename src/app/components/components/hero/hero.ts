import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {
  currentSlide = 0;
  slides: HTMLElement[] = [];
  dots: HTMLElement[] = [];
  interval: any;

  ngAfterViewInit() {
    this.slides = Array.from(document.querySelectorAll('.slide'));
    this.dots = Array.from(document.querySelectorAll('.dot'));
    this.startSlider();
  }

  startSlider() {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  resetSlider() {
    clearInterval(this.interval);
    this.startSlider();
  }

  showSlide(index: number) {
    this.slides.forEach(slide => slide.classList.remove('active'));
    this.dots.forEach(dot => dot.classList.remove('active'));
    
    this.slides[index].classList.add('active');
    this.dots[index].classList.add('active');
    this.currentSlide = index;
    this.resetSlider();
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.showSlide(this.currentSlide);
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.showSlide(this.currentSlide);
  }

  goToSlide(index: number) {
    this.showSlide(index);
  }
}