import { Component } from '@angular/core';
import { routes } from '../../../app.routes';
import { Router, Routes, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-menu',
  imports: [RouterLink,RouterModule],
  templateUrl: './side-menu.html',
})
export class SideMenu {

  public menuItems = routes
  .map(route => route.children ?? [])
  .flat()
  .filter( route => route && route.path)
  .filter( route => !route.path?.includes(':'))

  constructor(){

    // const dashboardRoutes = routes
    // .map(route => route.children ?? [])
    // .flat()
    // .filter( route => route && route.path)
    // .filter( route => !route.path?.includes(':'))

     console.log('items de menu',this.menuItems)

  }
  


}
