import { Component, ElementRef, PLATFORM_ID, ViewChild, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { SharedModule } from './shared/shared.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SharedModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  @ViewChild('shell', { static: true }) shell?: ElementRef<HTMLElement>;

  private readonly platformId = inject(PLATFORM_ID);
  protected readonly year = new Date().getFullYear();

  private outAnim?: Animation;

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  private get reduceMotion(): boolean {
    if (!this.isBrowser) return true;
    if (!('matchMedia' in window)) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  animateOut(): void {
    if (!this.isBrowser || this.reduceMotion) return;
    const el = this.shell?.nativeElement;
    if (!el) return;

    this.outAnim?.cancel();
    this.outAnim = el.animate(
      [
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(8px)' },
      ],
      { duration: 180, easing: 'ease', fill: 'forwards' },
    );
  }

  animateIn(): void {
    if (!this.isBrowser || this.reduceMotion) return;
    const el = this.shell?.nativeElement;
    if (!el) return;

    this.outAnim?.cancel();
    el.animate(
      [
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 320, easing: 'cubic-bezier(.2,.9,.2,1)', fill: 'both' },
    );
  }
}
