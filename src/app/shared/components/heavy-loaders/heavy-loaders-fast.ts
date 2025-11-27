import { Component, computed, input, signal } from '@angular/core';

//Para esete componente cuando se coloca 
//<ng-content>
//</ng-content>
//quiere decir que a este componente se le transformo para que desde el padre 
//se le envie los componentes

@Component({
  selector: 'app-heavy-loader-fast',
  imports: [],
  template: `
  <section [class]="ccsClass()">
    <ng-content>
    </ng-content>
  </section>
    `,
})
export class HeavyLoadersFast {

  ccsClass = input.required<string>()

}
