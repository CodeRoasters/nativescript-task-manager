import { Injectable } from '@angular/core';
export interface Task { id: number; title: string; description: string; completed: boolean; priority?: string; }
@Injectable()
export class TaskService {
 private nextId = 3;
 private tasks: Task[] = [{id:1,title:'Estudiar NativeScript',description:'Repasar el modulo 1',completed:true},{id:2,title:'Crear aplicacion movil',description:'Completar la practica',completed:false}];
 getTasks(): Task[] { return this.tasks; }
 addTask(title: string, description: string): void { this.tasks.push({id:this.nextId++,title,description,completed:false}); }
 toggle(task: Task): void { task.completed = !task.completed; }
}
