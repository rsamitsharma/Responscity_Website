import { AfterViewInit, Component, ElementRef, ViewEncapsulation, inject } from '@angular/core';
import { Router } from '@angular/router';
import { markActiveMenuItem } from '../mark-active-menu-item';

/**
 * The site footer (Elementor document 1273), shared by every page except home,
 * which uses a different footer document (3682) with its own CSS.
 *
 * Hosted on the `<div data-elementor-id="1273">` that already exists in each page
 * template, so Angular adds no wrapper and the DOM the theme selectors see is
 * unchanged.
 */
@Component({
  selector: 'div[data-elementor-id="1273"]',
  templateUrl: './page-footer.html',
  styleUrl: './page-footer.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class PageFooter implements AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly router = inject(Router);

  ngAfterViewInit(): void {
    markActiveMenuItem(this.host.nativeElement, this.router.url);
  }
}
