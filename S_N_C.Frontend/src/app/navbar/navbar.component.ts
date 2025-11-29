import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
} from '@angular/router';
import { filter, fromEvent, Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  open = signal(false);
  scrolled = signal(false);
  navigating = signal(false);

  private sub = new Subscription();

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.sub.add(
      this.router.events
        .pipe(
          filter(
            (
              e,
            ): e is
              | NavigationStart
              | NavigationEnd
              | NavigationCancel
              | NavigationError =>
              e instanceof NavigationStart ||
              e instanceof NavigationEnd ||
              e instanceof NavigationCancel ||
              e instanceof NavigationError,
          ),
        )
        .subscribe((e) => {
          if (e instanceof NavigationStart) {
            this.navigating.set(true);
          } else {
            this.navigating.set(false);
            queueMicrotask(() => this.updateIndicator());
          }
        }),
    );

    this.sub.add(fromEvent(window, 'resize').subscribe(() => this.updateIndicator()));
    this.updateIndicator();
  }

  toggle(): void {
    this.open.update((v) => !v);
  }

  close(): void {
    this.open.set(false);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!this.isBrowser) return;
    this.scrolled.set(window.scrollY > 8);
  }

  private updateIndicator(): void {
    if (!this.isBrowser) return;

    const nav = this.host.nativeElement.querySelector('.nav') as HTMLElement | null;
    if (!nav) return;

    const active = nav.querySelector<HTMLAnchorElement>('a.active');
    const indicator = nav.querySelector<HTMLElement>('.nav__indicator');

    if (!indicator || !active) {
      indicator?.style.setProperty('--x', '0px');
      indicator?.style.setProperty('--w', '0px');
      return;
    }

    const navBox = nav.getBoundingClientRect();
    const linkBox = active.getBoundingClientRect();
    const x = Math.round(linkBox.left - navBox.left);
    const w = Math.round(linkBox.width);

    indicator.style.setProperty('--x', `${x}px`);
    indicator.style.setProperty('--w', `${w}px`);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
