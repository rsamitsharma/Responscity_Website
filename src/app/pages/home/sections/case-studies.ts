import { Component } from '@angular/core';
import { Reveal } from '../../../shared/reveal';

/** "Selected case studies": heading, three case-study tiles and a link to all of them. */
@Component({
  selector: 'app-home-case-studies',
  templateUrl: './case-studies.html',
  styleUrl: './case-studies.scss',
  imports: [Reveal],
})
export class CaseStudiesSection {}
