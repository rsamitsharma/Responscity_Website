import { Component, ViewEncapsulation } from '@angular/core';

/**
 * Solutions mega-menu popup (Elementor template 1450) — the same panel every
 * other page shows. Home's own template (2702) still holds Tecnologia demo
 * content, and its `open_selector` points at a class no nav item has, so on
 * responscity.co.in home simply has no working mega-menu. Deliberate
 * divergence, at the user's request: home uses the real panel instead.
 */
@Component({
  selector: 'div[data-elementor-id="1450"]',
  templateUrl: './mega-menu-1450.html',
  styleUrl: './mega-menu-1450.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class MegaMenu1450Section {}
