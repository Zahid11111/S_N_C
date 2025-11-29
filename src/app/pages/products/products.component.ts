import { Component } from '@angular/core';
import { SiteContent } from '../../content/site-content';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent {
  content = SiteContent;

  toEnquiry(category: string): string {
    return `/contact?topic=${encodeURIComponent(category)}`;
  }
}
