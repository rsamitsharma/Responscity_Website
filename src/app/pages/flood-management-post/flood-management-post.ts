import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';

/**
 * "Why Every City Needs an IoT-Based Flood Management System" (WordPress post
 * 3595) — the Latest Insight card on home and the lead post on the blog.
 *
 * The slug is a leftover from the Tecnologia demo post it replaced
 * (`how-chat-gpt-is-revolutionizing-…`); every link on the site uses it, so it
 * is kept verbatim.
 */
@Component({
  selector: 'app-flood-management-post',
  templateUrl: './flood-management-post.html',
  styleUrl: './flood-management-post.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout],
})
export class FloodManagementPost extends ElementorPage {
  protected readonly themeId = 'how-chat-gpt-is-revolutionizing-the-way-we-find-information';

  protected readonly url = '/how-chat-gpt-is-revolutionizing-the-way-we-find-information/';

  protected readonly tags: CaseStudyTag[] = [{ label: 'AI', url: '/tag/ai/' }];

  protected readonly quote = '"In the face of rising waters, timely data is the strongest lifeboat a city can have."';

  protected readonly tweetUrl =
    'https://twitter.com/intent/tweet?text=%22In+the+face+of+rising+waters%2C+timely+data+is+the+strongest+lifeboat+a+city+can+have.%22%0A%0A' +
    '&url=https%3A%2F%2Fresponscity.co.in%2Fhow-chat-gpt-is-revolutionizing-the-way-we-find-information%2F';
}
