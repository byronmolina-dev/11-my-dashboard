import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Title } from '@shared/components/title/title';

@Component({
  selector: 'app-change-detection-page',
  imports: [Title,JsonPipe],
  templateUrl: './change-detection-page.html',
})
export class ChangeDetectionPage {

  frameworkAsSignal = signal({
    name:'Angular',
    releaseDate: 2016
  })

  frameworkAsProperty = ({
    name:'Angular',
    releaseDate: 2016
  })

  constructor(){

    this.frameworkAsProperty.name = 'React'

  }


}
