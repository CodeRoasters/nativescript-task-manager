import { Component, OnInit } from '@angular/core';
import { Application, isAndroid, Dialogs, View } from '@nativescript/core';
import { RouterExtensions, registerElement } from '@nativescript/angular';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Task, TaskService } from '../../services/task.service';
import * as Toast from 'nativescript-toast';
registerElement('PullToRefresh', () => require('@nativescript-community/ui-pulltorefresh').PullToRefresh);
@Component({selector:'ns-task-list',templateUrl:'./task-list.component.html',styleUrls:['./task-list.component.css']})
export class TaskListComponent implements OnInit {
 tasks: Task[] = []; platformMessage = ''; query = ''; rotation = 0;
 constructor(private service: TaskService, private router: RouterExtensions) {}
 ngOnInit() { this.tasks = this.service.getTasks(); if (isAndroid) this.platformMessage = 'Ejecutando en Android'; }
 get filtered(): Task[] { return this.tasks.filter(t => (t.title+' '+t.description).toLowerCase().includes(this.query.toLowerCase())); }
 detail(e: any) { const task = this.filtered[e.index]; if(task) this.router.navigate(['/tasks/detail',task.id]); }
 async priority(task: Task) { const value = await Dialogs.action({title:'Prioridad',cancelButtonText:'Cancelar',actions:['Alta','Media','Baja']}); if(value !== 'Cancelar' && value) { task.priority=value; Toast.makeText('Prioridad actualizada').show(); } }
 refresh(e: any) { try { const titles=['Revisar pendientes','Preparar informe','Organizar agenda']; this.service.addTask(titles[Math.floor(Math.random()*titles.length)],'Tarea agregada al actualizar'); this.tasks=[...this.service.getTasks()]; Toast.makeText('Nueva tarea agregada').show(); } finally { e.object.refreshing=false; } }
 animate(e: any) { this.rotation+=360; (e.object as View).animate({rotate:this.rotation,duration:450}); }
 help() { Toast.makeText('Desliza hacia abajo para actualizar').show(); }
 openDrawer() { (Application.getRootView() as RadSideDrawer).showDrawer(); }
}
