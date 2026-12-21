import { shareText } from '@nativescript/social-share';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { Task, TaskService } from '../../services/task.service';
import * as Toast from 'nativescript-toast';
@Component({selector:'ns-task-detail',templateUrl:'./task-detail.component.html'})
export class TaskDetailComponent implements OnInit {
 task?: Task;
 constructor(private route: ActivatedRoute,private service: TaskService,private router: RouterExtensions) {}
 ngOnInit(){this.task=this.service.getTasks().find(t=>t.id===Number(this.route.snapshot.paramMap.get('id')));}
 toggle(){if(this.task){this.service.toggle(this.task);Toast.makeText('Estado actualizado').show();}}
 share(){if(this.task) shareText(this.task.title+'\n'+this.task.description);}
 back(){this.router.back();}
}