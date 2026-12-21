import { Injectable } from '@angular/core';
import { createStore } from 'redux';
import { BehaviorSubject, map, distinctUntilChanged } from 'rxjs';
import { Task } from './task.service';
import { reducer, State } from './reading.reducer';
@Injectable({providedIn:'root'})
export class ReadingStore {
 readonly store=createStore(reducer);
 private state$=new BehaviorSubject<State>(this.store.getState());
 constructor(){this.store.subscribe(()=>this.state$.next(this.store.getState()));}
 select<T>(selector:(state:State)=>T){return this.state$.pipe(map(selector),distinctUntilChanged());}
 readonly reading$=this.state$.asObservable();
 read(task:Task){this.store.dispatch({type:'READ_NOW',task});}
}
