import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { API_BASE_URL } from './api.config';
import { Task } from './task.service';
@Injectable({providedIn:'root'})
export class TaskApiService {
 constructor(private http: HttpClient) {}
 search(query:string) { return this.http.get<Task[]>(API_BASE_URL+'/tasks',{params:new HttpParams().set('search',query)}); }
}
