import { NativeToolsComponent, MapComponent } from './native-tools.component';
import { HomeComponent, FavoritesComponent, SettingsComponent } from './extra.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';
import { MinTitleDirective } from './min-title.directive';
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { TasksRoutingModule } from './tasks-routing.module';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskCreateComponent } from './task-create/task-create.component';
@NgModule({imports:[NativeScriptCommonModule,NativeScriptFormsModule,TasksRoutingModule],declarations:[NativeToolsComponent,MapComponent,HomeComponent,FavoritesComponent,SettingsComponent,TaskListComponent,TaskCreateComponent,TaskDetailComponent,MinTitleDirective],schemas:[NO_ERRORS_SCHEMA]})
export class TasksModule {}
