import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Todo } from '../model/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private apiUrl = 'http://localhost:3000/todo';
  constructor(private http: HttpClient) { }

  getTodos() {
    return this.http.get<Todo[]>(this.apiUrl)
  }
  addTodo(todo:Todo){
    return this.http.post<Todo>(this.apiUrl, todo)
  }
  updateTodo(todo:Todo) {
    return this.http.put<Todo>(`${this.apiUrl}/${todo.id}`, todo);
  }
  deleteTodo(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
