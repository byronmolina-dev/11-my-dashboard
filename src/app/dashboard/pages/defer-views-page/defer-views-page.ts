import { Component } from '@angular/core';
import { HeavyLoadersSlow } from '@shared/components/heavy-loaders/heavy-loaders-slow';
import { Title } from '@shared/components/title/title';

@Component({
  selector: 'app-defer-views-page',
  imports: [Title,HeavyLoadersSlow],
  templateUrl: './defer-views-page.html',
})
export class DeferViewsPage {

}
