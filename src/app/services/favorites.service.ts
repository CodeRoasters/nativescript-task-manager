import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { Task } from './task.service';
@Injectable({providedIn:'root'})
export class FavoritesService {
 get items():Task[]{try{return JSON.parse(ApplicationSettings.getString('favorites','[]'));}catch{return [];}}
 has(task:Task){return this.items.some(t=>t.id===task.id);}
 toggle(task:Task){const items=this.items; ApplicationSettings.setString('favorites',JSON.stringify(this.has(task)?items.filter(t=>t.id!==task.id):[...items,task]));}
}
