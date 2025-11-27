import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Title } from '@shared/components/title/title';

type Grade = 'A'|'B'|'F'

@Component({
  selector: 'app-control-flow-page',
  imports: [Title,JsonPipe],
  templateUrl: './control-flow-page.html',
  
})
export class ControlFlowPage {

  showContet = signal(false)
  grade = signal<Grade>('A')
  frameworks = signal(['Angular','Vue','Swelte','Quick','React'])
  frameworks2 = signal([])


  changeShowContet(value:boolean){
    this.showContet.set(value)

  }

  changeGrade(value:Grade){

    switch ( value ) {
      case 'A':
        this.grade.set('B')
          break;
      case 'B':
        this.grade.set('F')
        break;
      case 'F':
        this.grade.set('A')  
        break;
      default:
        break  

  }


}


changeFrameworks(){
  const list  = this.frameworks().reverse()
  this.frameworks.set(list)
    
}


}