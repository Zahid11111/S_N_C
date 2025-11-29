import { Component } from '@angular/core';
import { SiteContent } from '../../content/site-content';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent {
  content = SiteContent;
}
