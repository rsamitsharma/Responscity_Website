import { Component } from '@angular/core';
import { Reveal } from '../../../shared/reveal';

// "Insights": the latest blog post as one wide card.
@Component({
  selector: 'app-home-insights',
  templateUrl: './insights.html',
  styleUrl: './insights.scss',
  imports: [Reveal],
})
export class InsightsSection {
  protected readonly post = {
    title: 'Why Every City Needs an IoT-Based Flood Management System',
    excerpt:
      'At Responscity, our IoT-based Disaster Management System has already been deployed in flood-prone zones of ' +
      'Bharuch, Daman, and Silvassa.',
    url: '/how-chat-gpt-is-revolutionizing-the-way-we-find-information/',
    tag: 'AI',
    image: '/wp-content/uploads/2023/03/2151810138.jpg',
  };
}
