import { Component } from '@angular/core';

/** "Latest Insight": the most recent blog post. */
@Component({
  selector: 'app-home-insights',
  templateUrl: './insights.html',
  styleUrl: './insights.scss',
})
export class InsightsSection {
  protected readonly posts = [
    {
      title: 'Why Every City Needs an IoT-Based Flood Management System',
      url: '/how-chat-gpt-is-revolutionizing-the-way-we-find-information/',
      tag: { label: 'AI', url: '/tag/ai/' },
      image: '/wp-content/uploads/2023/03/2151810138.jpg',
    },
  ];
}
