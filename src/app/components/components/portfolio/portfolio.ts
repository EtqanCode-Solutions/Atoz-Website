import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss'
})
export class Portfolio {
 items = [
    {
      image: 'assets/images/profile.jpg',
      name: 'أحمد محمد',
      subject: 'مدرس رياضيات',
      bio: 'متخصص في شرح المناهج السعودية والإماراتية بطريقة مبسطة'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'سارة عبدالله',
      subject: 'مدرسة لغة إنجليزية',
      bio: 'خبيرة في تحضير الطلاب لاختبارات الآيلتس والتوفل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'خالد حسن',
      subject: 'مدرس فيزياء',
      bio: 'يقدم شرحًا تفاعليًا للمفاهيم الفيزيائية المعقدة'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'نورا أحمد',
      subject: 'مدرسة لغة عربية',
      bio: 'متخصصة في النحو والصرف والإملاء لجميع المراحل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'ياسر علي',
      subject: 'مدرس كيمياء',
      bio: 'يستخدم التجارب العملية لتبسيط المفاهيم الكيميائية'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'سارة عبدالله',
      subject: 'مدرسة لغة إنجليزية',
      bio: 'خبيرة في تحضير الطلاب لاختبارات الآيلتس والتوفل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'خالد حسن',
      subject: 'مدرس فيزياء',
      bio: 'يقدم شرحًا تفاعليًا للمفاهيم الفيزيائية المعقدة'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'نورا أحمد',
      subject: 'مدرسة لغة عربية',
      bio: 'متخصصة في النحو والصرف والإملاء لجميع المراحل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'ياسر علي',
      subject: 'مدرس كيمياء',
      bio: 'يستخدم التجارب العملية لتبسيط المفاهيم الكيميائية'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'سارة عبدالله',
      subject: 'مدرسة لغة إنجليزية',
      bio: 'خبيرة في تحضير الطلاب لاختبارات الآيلتس والتوفل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'خالد حسن',
      subject: 'مدرس فيزياء',
      bio: 'يقدم شرحًا تفاعليًا للمفاهيم الفيزيائية المعقدة'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'نورا أحمد',
      subject: 'مدرسة لغة عربية',
      bio: 'متخصصة في النحو والصرف والإملاء لجميع المراحل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'ياسر علي',
      subject: 'مدرس كيمياء',
      bio: 'يستخدم التجارب العملية لتبسيط المفاهيم الكيميائية'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'سارة عبدالله',
      subject: 'مدرسة لغة إنجليزية',
      bio: 'خبيرة في تحضير الطلاب لاختبارات الآيلتس والتوفل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'خالد حسن',
      subject: 'مدرس فيزياء',
      bio: 'يقدم شرحًا تفاعليًا للمفاهيم الفيزيائية المعقدة'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'نورا أحمد',
      subject: 'مدرسة لغة عربية',
      bio: 'متخصصة في النحو والصرف والإملاء لجميع المراحل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'ياسر علي',
      subject: 'مدرس كيمياء',
      bio: 'يستخدم التجارب العملية لتبسيط المفاهيم الكيميائية'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'سارة عبدالله',
      subject: 'مدرسة لغة إنجليزية',
      bio: 'خبيرة في تحضير الطلاب لاختبارات الآيلتس والتوفل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'خالد حسن',
      subject: 'مدرس فيزياء',
      bio: 'يقدم شرحًا تفاعليًا للمفاهيم الفيزيائية المعقدة'
    },
    {
      image: 'assets/images/profile 1.jpg',
      name: 'نورا أحمد',
      subject: 'مدرسة لغة عربية',
      bio: 'متخصصة في النحو والصرف والإملاء لجميع المراحل'
    },
    {
      image: 'assets/images/profile.jpg',
      name: 'ياسر علي',
      subject: 'مدرس كيمياء',
      bio: 'يستخدم التجارب العملية لتبسيط المفاهيم الكيميائية'
    },
  ];

  currentPage = 1;
  itemsPerPage = 6;
  pagedItems: any[] = [];
  pageNumbers: number[] = [];
  totalPages = 0; // ✅ أضف هذا السطر لحل الخطأ


ngOnInit() {
  console.log('Portfolio component loaded');
  this.calculatePages();
  this.setPage(1);
}


  calculatePages() {
    this.totalPages = Math.ceil(this.items.length / this.itemsPerPage);
    this.pageNumbers = Array(this.totalPages).fill(0).map((x, i) => i + 1);
  }

  setPage(page: number) {
    this.currentPage = page;
    const startIndex = (page - 1) * this.itemsPerPage;
    this.pagedItems = this.items.slice(startIndex, startIndex + this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.setPage(this.currentPage + 1);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.setPage(this.currentPage - 1);
    }
  }
}
