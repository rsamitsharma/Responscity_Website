import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';

/**
 * The "How Digital House Identification (DHI) is Transforming Urban Governance"
 * post — the article the "Digital Transformation" card in the Solutions
 * mega-menu opens, and the featured story on Blog and Case studies.
 *
 * Its slug is inherited from a long-replaced Tecnologia demo post
 * ("how-startups-are-cutting-cloud-costs…"); the title was rewritten in
 * WordPress but the permalink never was, and every link on the site points at
 * the old one, so the route has to keep it.
 */
@Component({
  selector: 'app-dhi-post',
  templateUrl: './dhi-post.html',
  styleUrl: './dhi-post.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout],
})
export class DhiPost extends ElementorPage {
  // Must match `data-page-theme` in index.html, which the entry-URL script
  // derives from the first path segment — so it is the slug, not the folder.
  protected readonly themeId =
    'how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers';

  protected readonly quote =
    '"A city isn\'t truly smart until every home has a digital identity and every citizen has a voice."';

  protected readonly tweetUrl =
    'https://twitter.com/intent/tweet?text=%22A+city+isn%27t+truly+smart+until+every+home+has+a+digital+identity+and+every+citizen+has+a+voice.%22' +
    '&url=https%3A%2F%2Fresponscity.co.in%2Fhow-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers%2F';

  protected readonly tags: CaseStudyTag[] = [
    { label: 'Cybersecurity', url: '/tag/cybersecurity/' },
    { label: 'Development', url: '/tag/development/' },
    { label: 'IT', url: '/tag/it/' },
  ];
}
