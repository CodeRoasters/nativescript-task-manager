import { Injectable, NgZone } from '@angular/core';
import { firebase } from '@nativescript/firebase-core';
import '@nativescript/firebase-messaging';
import { BehaviorSubject } from 'rxjs';
import * as Toast from 'nativescript-toast';
@Injectable({providedIn:'root'})
export class PushService {
 readonly token$ = new BehaviorSubject<string>('');
 readonly status$ = new BehaviorSubject<string>('Firebase pendiente de configurar');
 private initialized = false;
 private pending?: Promise<void>;
 constructor(private zone:NgZone) {}
 initialize():Promise<void> {
  if(this.initialized) return Promise.resolve();
  if(this.pending) return this.pending;
  this.pending=this.setup().finally(()=>{this.pending=undefined;});
  return this.pending;
 }
 private async setup(){
  try {
   await firebase().initializeApp();
   const messaging=firebase().messaging();
   await messaging.requestPermission();
   messaging.onMessage(message=>this.zone.run(()=>Toast.makeText(message.notification?.body || message.notification?.title || 'Nueva notificacion').show()));
   messaging.onToken(token=>this.zone.run(()=>this.token$.next(token)));
   const token=await messaging.getToken();
   this.zone.run(()=>{this.token$.next(token);this.status$.next('Firebase conectado');});
   this.initialized=true;
  } catch(e){this.zone.run(()=>this.status$.next('Firebase: '+String(e)));throw e;}
 }
}
