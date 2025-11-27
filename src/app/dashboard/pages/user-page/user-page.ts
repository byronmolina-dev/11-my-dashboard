import { JsonPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { User } from '@interfaces/request-response';
import { UsersServices } from '@services/users';
import { Title } from '@shared/components/title/title';

@Component({
  selector: 'app-user-page',
  imports: [Title],
  templateUrl: './user-page.html',
})
export class UserPage {

  usersService = inject(UsersServices)
  parametroPage =   signal<string>(''); 
  private route = inject(ActivatedRoute);
  miuser = signal<User>({
    id: 0,
    email: '',
    first_name: '',
    last_name: '',
    avatar: ''
  })

  fullName = computed(()=> {
    if (this.miuser()) {
    return this.miuser().first_name + ' ' + this.miuser().last_name 
    }
    return 'Información del usuario no existen'

  })

  constructor(){
    this.route.paramMap.subscribe(params => {
      const parStr = params.get('id');
      if (parStr) {
        this.parametroPage.set(parStr); // Actualiza la señal automáticamente
        console.log('Parámetro id cambiado a:', parStr);
        this.getUserById(parStr) 
      }
  })
}

getUserById(id:string) {
  this.usersService.getUserById(id).subscribe({
    next: (resp) => {
      this.miuser.set(resp );
    },
    error: (err) => {
      console.error('Error al obtener usuarios', err);
    }
  });

  }







}
