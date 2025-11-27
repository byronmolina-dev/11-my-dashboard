import { Component, inject, signal } from '@angular/core';
import { User } from '@interfaces/request-response';
import { UsersServices } from '@services/users';
import { Title } from '@shared/components/title/title';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-users-page',
  imports: [Title, RouterLink],
  templateUrl: './users-page.html',
  })
export class UsersPage {

  userServices = inject(UsersServices)
  users =signal<User[]>([])

  constructor(){
    this.getUsers()  
  }
    
  getUsers(){

    this.userServices.getUsers().subscribe({
      next: (resp) => {
        this.users.set(resp );
      },
      error: (err) => {
        console.error('Error al obtener usuarios', err);
      }
    });
  }



}
