import { Component } from '@angular/core';
import { Todo } from '../model/todo.model';
import { TodoService } from '../services/todo';
import { todo } from 'node:test';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
  standalone: true
})
export class TodoComponent {
  todos: Todo[] = [];
  newTitle: string = '';
  newTask: string = '';

  constructor(private todoService: TodoService) {}

  ngOnInit(){
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe((data) => this.todos = data)
  }

  addTodo() {
   if(!this.newTitle.trim() || !this.newTask.trim()) return;
    const todo: Todo = {
      title: this.newTitle.trim(),
      task: this.newTask.trim()
    }
    this.todoService.addTodo(todo).subscribe(() => {
      this.newTitle = '';
      this.newTask = '';
      this.loadTodos();
    },
    (error) => {
      alert('Error adding todo:' + error.message);
    });
  }
  updateTodo(todo: Todo) {
    this.todoService.updateTodo(todo).subscribe(() => {
      this.loadTodos();
    });
  }
  deleteTodo(id: number) {
    this.todoService.deleteTodo(id).subscribe(() => {
      this.loadTodos()
    })
  }
}


