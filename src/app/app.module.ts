import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptModule, NativeScriptHttpClientModule } from '@nativescript/angular';
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { TaskService } from './services/task.service';
@NgModule({ bootstrap: [AppComponent], imports: [NativeScriptModule, NativeScriptHttpClientModule, NativeScriptUISideDrawerModule, AppRoutingModule], declarations: [AppComponent], providers: [TaskService], schemas: [NO_ERRORS_SCHEMA] })
export class AppModule {}
