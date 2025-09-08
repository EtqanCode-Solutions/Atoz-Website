import { Component } from '@angular/core';
import { Header } from '../../components/components/header/header';
import { Hero } from '../../components/components/hero/hero';
import { Services } from '../../components/components/services/services';
import { Portfolio } from '../../components/components/portfolio/portfolio';
import { ContactUs } from '../../components/components/contact-us/contact-us';
import { Testimonials } from '../../components/components/testimonials/testimonials';
import { Footer } from '../../components/components/footer/footer';

@Component({
  selector: 'app-home',
  imports: [Header, Hero, Services, Portfolio, ContactUs, Testimonials, Footer],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
