import { NgModule } from '@angular/core';
import { NativeScriptRouterModule } from '@nativescript/angular';
@NgModule({ imports: [NativeScriptRouterModule.forRoot([{path: '', redirectTo: 'tasks/home', pathMatch: 'full'}, {path: 'tasks', loadChildren: () => import('./tasks/tasks.module').then(m => m.TasksModule)}])], exports: [NativeScriptRouterModule] })
export class AppRoutingModule {}
