import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [NgFor],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class Testimonials implements OnInit {
testimonials = [
    {
      name: 'أحمد السيد',
      title: 'مدرس فيزياء',
      image: 'assets/images/profile.jpg',
      message: 'لقد غيرت هذه الخدمة طريقة وصولي لطلابي بشكل جذري. من الصعب تخيل العودة للطريقة التقليدية بعد هذه التجربة.'
    },
    {
      name: 'سارة جمال',
      title: 'مدرسة لغة إنجليزية',
      image: 'assets/images/profile 1.jpg',
      message: 'الاحترافية في التنفيذ والدقة في التوقيتات جعلت التعامل مع الفريق تجربة ممتعة ومثمرة.'
    },
    {
      name: 'خالد يوسف',
      title: 'مدرس كيمياء',
      image: 'assets/images/profile.jpg',
      message: 'لم أكن أتوقع هذا المستوى من الإبداع في العرض والتقديم. الطلاب أصبحوا أكثر تفاعلاً مع المحتوى.'
    },
    {
      name: 'نورا محمد',
      title: 'مدرسة رياضيات',
      image: 'assets/images/profile 1.jpg',
      message: 'التحول الرقمي كان مخيفاً بالنسبة لي، لكن الفريق جعله يبدو سهلاً وطبيعياً.'
    }
  ];

  rotations = [-3, 2, -1, 1];
  activeCard = 0;

  ngOnInit() {
    this.startAutoRotation();
  }

  startAutoRotation() {
    setInterval(() => {
      this.nextTestimonial();
    }, 6000);
  }

  activateCard(index: number) {
    this.activeCard = index;
  }

  nextTestimonial() {
    this.activeCard = (this.activeCard + 1) % this.testimonials.length;
  }

  prevTestimonial() {
    this.activeCard = (this.activeCard - 1 + this.testimonials.length) % this.testimonials.length;
  }
}