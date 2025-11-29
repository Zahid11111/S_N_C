import { Component } from '@angular/core';
import { SiteContent } from '../../content/site-content';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
})
export class HomePageComponent {
  content = SiteContent;
}
