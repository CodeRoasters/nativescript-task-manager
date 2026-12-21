import 'zone.js';
import { Component, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { TaskService } from '../app/services/task.service';
@Component({selector:'web-app',template:`<main><h1>Task Manager</h1><nav><button (click)="creating=false">Mis tareas</button><button (click)="creating=true">Nueva tarea</button></nav><section *ngIf="!creating"><article *ngFor="let task of service.getTasks()"><h2>{{task.title}}</h2><p>{{task.description}}</p><button (click)="service.toggle(task)">{{task.completed ? 'Completada' : 'Pendiente'}}</button></article></section><form *ngIf="creating" (ngSubmit)="save()"><input name="title" [(ngModel)]="title" placeholder="Titulo" required><textarea name="description" [(ngModel)]="description" placeholder="Descripcion"></textarea><button type="submit">Guardar</button></form></main>`})
class WebApp { creating=false; title=''; description=''; constructor(public service:TaskService){} save(){if(!this.title.trim())return;this.service.addTask(this.title.trim(),this.description.trim());this.title='';this.description='';this.creating=false;} }
@NgModule({imports:[BrowserModule,FormsModule],declarations:[WebApp],providers:[TaskService],bootstrap:[WebApp]}) class WebModule {}
platformBrowserDynamic().bootstrapModule(WebModule).catch(console.error);
