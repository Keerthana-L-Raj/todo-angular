import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent implements OnInit {
  todos: any[] = [];
  filter: string = 'all'; // all | completed | pending

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('https://dummyjson.com/todos')
      .subscribe(data => {
        this.todos = data.todos;
      });
  }

  toggleTask(task: any) {
    task.completed = !task.completed;
  }

  setFilter(type: string) {
    this.filter = type;
  }

  get filteredTasks() {
    if (this.filter === 'completed') {
      return this.todos.filter(t => t.completed);
    } else if (this.filter === 'pending') {
      return this.todos.filter(t => !t.completed);
    }
    return this.todos;
  }
}
