import { Component } from '@angular/core';
import { HeavyLoadersFast } from '@shared/components/heavy-loaders/heavy-loaders-fast';
import { Title } from '@shared/components/title/title';

@Component({
  selector: 'app-defer-options-page',
  imports: [Title,HeavyLoadersFast],
  templateUrl: './defer-options-page.html',
})
export class DeferOptionsPage {

ccsPrueba :string = 'bg-blue-500 h-20'

}
