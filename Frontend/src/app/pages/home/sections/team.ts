import { Component } from '@angular/core';
import { Reveal } from '../../../shared/reveal';

// "Our team": the leadership, plus a card that points to open positions.
@Component({
  selector: 'app-home-team',
  templateUrl: './team.html',
  styleUrl: './team.scss',
  imports: [Reveal],
})
export class TeamSection {
  protected readonly people = [
    { name: 'Rushabh Shah', role: 'Founder & CEO', url: '/team/rushabh_shah/', photo: 'rushabh.png', width: 709 },
    { name: 'Aagam Sanghavi', role: 'Chief Technology Officer', url: '/team/aagam_sanghavi/', photo: 'aagam.png', width: 709 },
    { name: 'Yash Sanghavi', role: 'Chief Operating Officer', url: '/team/yash_sanghavi/', photo: 'yash.png', width: 708 },
  ];
}
