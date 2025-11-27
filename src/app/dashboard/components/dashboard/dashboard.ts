import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenu } from '../../../shared/components/side-menu/side-menu';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet,SideMenu],
  templateUrl: './dashboard.html',
})
export class Dashboard {

}
