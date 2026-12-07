import { Component } from '@angular/core';

/**
 * The "Google 4.9 ★★★★½ · Customer reviews" badge. The host is a wrapping
 * flex row; the page sets its width and any spacing around it.
 */
@Component({
  selector: 'app-google-rating',
  templateUrl: './google-rating.html',
  styleUrl: './google-rating.scss',
})
export class GoogleRating {
  /** Four full stars and a half. */
  protected readonly stars = [100, 100, 100, 100, 50];

  protected readonly reviews =
    'https://www.google.com/maps/place/Responscity+Systems+(P.)+Ltd./@21.1874609,72.7387149,989m/data=!3m1!1e3!4m18' +
    '!1m9!3m8!1s0x3be04e93e335ed93:0x7f141c7458b42d55!2sResponscity+Systems+(P.)+Ltd.!8m2!3d21.1874609!4d72.7387149' +
    '!9m1!1b1!16s%2Fg%2F11cn3p446n!3m7!1s0x3be04e93e335ed93:0x7f141c7458b42d55!8m2!3d21.1874609!4d72.7387149!9m1!1b1' +
    '!16s%2Fg%2F11cn3p446n?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D';
}
