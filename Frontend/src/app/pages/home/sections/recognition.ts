import { Component } from '@angular/core';
import { Reveal } from '../../../shared/reveal';

// Dark band: a client testimonial beside the awards and the organisations that recognised our work.
@Component({
  selector: 'app-home-recognition',
  templateUrl: './recognition.html',
  styleUrl: './recognition.scss',
  imports: [Reveal],
})
export class RecognitionSection {}
