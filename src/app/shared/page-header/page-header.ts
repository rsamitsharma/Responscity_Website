import { AfterViewInit, Component, ElementRef, ViewEncapsulation, inject } from '@angular/core';
import { Router } from '@angular/router';
import { markActiveMenuItem } from '../mark-active-menu-item';

/**
 * The site header (Elementor document 171), shared by every page except home,
 * which uses a different header document (2062) with its own CSS.
 *
 * Hosted on the `<div data-elementor-id="171">` that already exists in each page
 * template, so Angular adds no wrapper and the DOM the theme selectors see is
 * unchanged.
 */
@Component({
  selector: 'div[data-elementor-id="171"]',
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class PageHeader implements AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly router = inject(Router);

  ngAfterViewInit(): void {
    markActiveMenuItem(this.host.nativeElement, this.router.url);
  }
}
