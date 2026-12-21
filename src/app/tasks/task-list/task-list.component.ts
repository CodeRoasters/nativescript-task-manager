import { Component, OnInit } from '@angular/core';
import { Application, isAndroid } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Task, TaskService } from '../../services/task.service';
@Component({selector:'ns-task-list',templateUrl:'./task-list.component.html',styleUrls:['./task-list.component.css']})
export class TaskListComponent implements OnInit {
 tasks: Task[] = []; platformMessage = '';
 constructor(private service: TaskService) {}
 ngOnInit() { this.tasks = this.service.getTasks(); if (isAndroid) { this.platformMessage = 'Ejecutando en Android'; } }
 toggle(task: Task) { this.service.toggle(task); }
 openDrawer() { (Application.getRootView() as RadSideDrawer).showDrawer(); }
}
