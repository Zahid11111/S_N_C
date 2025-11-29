import { Component } from '@angular/core';

type ContactModel = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  spaceType: 'Reception' | 'Toilets' | 'Office' | 'Showroom' | 'Lobby' | 'Open Space' | 'Other';
  volume: string;
  message: string;
};

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
  sent = false;

  model: ContactModel = {
    fullName: '',
    email: '',
    company: '',
    phone: '',
    spaceType: 'Office',
    volume: '',
    message: '',
  };

  submit(): void {
    // Frontend-only demo: you can hook this to an API later
    this.sent = true;
  }
}
