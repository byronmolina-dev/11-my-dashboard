import { HttpClient, HttpHeaders } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { User, UserResponse, UsersResponse } from '@interfaces/request-response';
import { delay, map, Observable } from 'rxjs';


interface State {
  users: User[];
  loading: boolean
}

@Injectable({
  providedIn: 'root',
})
export class UsersServices {

  private state = signal<State>({users:[],loading:true})

  private http = inject(HttpClient)

  users = computed(()=> this.state().users)
  loading = computed(()=> this.state().loading)
  
  constructor(){

  
  }

  getUsers():Observable<User[]>{
      const headers =  new HttpHeaders( {
        'x-api-key': 'reqres-free-v1'
      });

      return this.http.get<UsersResponse>('https://reqres.in/api/users', { headers })
      .pipe(
        delay(1500),
        map(resp => resp.data)
      );

  }

  getUserById(id: string): Observable<User> {
    const headers = new HttpHeaders({
      'x-api-key': 'reqres-free-v1'
    });
  
    return this.http.get<UserResponse>('https://reqres.in/api/users/' + id, { headers })
      .pipe(
        map(resp => resp.data)
      );
  }

  
}
