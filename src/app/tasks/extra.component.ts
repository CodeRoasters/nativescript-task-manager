import { Component } from '@angular/core';
import { Application, ApplicationSettings } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { FavoritesService } from '../services/favorites.service';
import { ReadingStore } from '../services/reading.store';
import { Task } from '../services/task.service';
function drawer(){(Application.getRootView() as RadSideDrawer).showDrawer();}
@Component({template:`<ActionBar title="Inicio"><ActionItem text="Menu" (tap)="menu()"/></ActionBar><GridLayout rows="auto,*" padding="12"><Label text="Tareas para leer ahora"/><ListView row="1" [items]="(reading$ | async) || []"><ng-template let-task="item"><StackLayout padding="12"><Label [text]="task.title"/><Label [text]="task.description"/></StackLayout></ng-template></ListView></GridLayout>`})
export class HomeComponent { reading$=this.reading.select(s=>s.reading); constructor(private reading:ReadingStore){} menu=drawer; }
@Component({template:`<ActionBar title="Favoritos"><ActionItem text="Menu" (tap)="menu()"/></ActionBar><ListView [items]="items"><ng-template let-task="item"><GridLayout columns="*,auto,auto"><Label [text]="task.title" textWrap="true"/><Button col="1" text="Leer ahora" (tap)="read(task)"/><Button col="2" text="Quitar" (tap)="remove(task)"/></GridLayout></ng-template></ListView>`})
export class FavoritesComponent {items=this.favorites.items;constructor(private favorites:FavoritesService,private reading:ReadingStore){} menu=drawer;read(task:Task){this.reading.read(task);}remove(task:Task){this.favorites.toggle(task);this.items=this.favorites.items;}}
@Component({template:`<ActionBar title="Settings"><ActionItem text="Menu" (tap)="menu()"/></ActionBar><StackLayout padding="20"><Label [text]="'Usuario: '+saved"/><TextField hint="Nombre de usuario" [(ngModel)]="username"/><Button text="Guardar" (tap)="save()"/></StackLayout>`})
export class SettingsComponent {saved=ApplicationSettings.getString('username','');username=this.saved;menu=drawer;save(){this.saved=this.username.trim();ApplicationSettings.setString('username',this.saved);}}
