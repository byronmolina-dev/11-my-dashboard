import { Component, input } from '@angular/core';

@Component({
  selector: 'app-heavy-loaders-slow',
  imports: [],
  template: `<section [class]="['w-full h-[600px]',ccsClass()]" >
   <h1>Hola Mundo</h1>
   </section>
   `,
})
export class HeavyLoadersSlow {

  ccsClass = input.required()

  constructor(){
    
    const start = Date.now();
    while (Date.now() - start < 4000){

    }

  }


}
