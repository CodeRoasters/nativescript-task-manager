import { NativeToolsComponent, MapComponent } from './native-tools.component';
import { HomeComponent, FavoritesComponent, SettingsComponent } from './extra.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';
import { NgModule } from '@angular/core';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskCreateComponent } from './task-create/task-create.component';
@NgModule({imports:[NativeScriptRouterModule.forChild([{path:'',redirectTo:'list',pathMatch:'full'},{path:'native',component:NativeToolsComponent},{path:'map',component:MapComponent},{path:'home',component:HomeComponent},{path:'favorites',component:FavoritesComponent},{path:'settings',component:SettingsComponent},{path:'list',component:TaskListComponent},{path:'detail/:id',component:TaskDetailComponent},{path:'create',component:TaskCreateComponent}])],exports:[NativeScriptRouterModule]})
export class TasksRoutingModule {}
