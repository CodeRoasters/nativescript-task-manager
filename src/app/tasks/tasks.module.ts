import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { TasksRoutingModule } from './tasks-routing.module';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskCreateComponent } from './task-create/task-create.component';
@NgModule({imports:[NativeScriptCommonModule,NativeScriptFormsModule,TasksRoutingModule],declarations:[TaskListComponent,TaskCreateComponent],schemas:[NO_ERRORS_SCHEMA]})
export class TasksModule {}
