import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Application } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { TaskService } from '../../services/task.service';
@Component({selector:'ns-task-create',templateUrl:'./task-create.component.html'})
export class TaskCreateComponent {
 title = ''; description = ''; error = '';
 constructor(private service: TaskService, private router: RouterExtensions) {}
 save() { if (this.title.trim().length < 3) { this.error = 'Ingresa un titulo'; return; } this.service.addTask(this.title.trim(),this.description.trim()); this.title=''; this.description=''; this.error=''; this.router.navigate(['/tasks/list']); }
 openDrawer() { (Application.getRootView() as RadSideDrawer).showDrawer(); }
}
