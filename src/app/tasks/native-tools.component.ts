import { Component } from '@angular/core';
import { registerElement } from '@nativescript/angular';
import { Application, ImageSource, knownFolders, path } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import * as camera from '@nativescript/camera';
import { shareText, shareImage } from '@nativescript/social-share';
import { MapView, Marker } from '@nativescript/google-maps';
import { PushService } from '../services/push.service';
import * as Toast from 'nativescript-toast';
registerElement('MapView',()=>MapView);
@Component({selector:'ns-native-tools',template:`<ActionBar title="Herramientas nativas"><NavigationButton text="Menu" (tap)="menu()"/></ActionBar><ScrollView><StackLayout padding="16"><Button text="Conectar Firebase" (tap)="connect()"/><Label [text]="push.status$ | async" textWrap="true"/><TextView [text]="(push.token$ | async) || 'Sin token'" editable="false" height="130"/><Button text="Compartir texto" (tap)="text()"/><Button text="Compartir imagen de ejemplo" (tap)="sample()"/><Button text="Tomar fotografia" (tap)="capture()"/><Image [src]="photo" height="220" stretch="aspectFit" *ngIf="photo"/><Button text="Compartir fotografia" (tap)="share()" [isEnabled]="!!photo"/></StackLayout></ScrollView>`})
export class NativeToolsComponent {
 photo?:ImageSource;
 constructor(public push:PushService){}
 menu(){(Application.getRootView() as RadSideDrawer).showDrawer();}
 connect(){this.push.initialize().catch(()=>{});}
 text(){shareText('Task Manager - Organiza tus tareas');}
 async sample(){try{const image=await ImageSource.fromFile(path.join(knownFolders.currentApp().path,'assets','share.png'));shareImage(image);}catch(e){Toast.makeText(String(e)).show();}}
 async capture(){try{await camera.requestPermissions();const asset=await camera.takePicture({width:1200,height:1200,keepAspectRatio:true,saveToGallery:false});this.photo=await ImageSource.fromAsset(asset);}catch(e){Toast.makeText(String(e)).show();}}
 share(){if(this.photo)shareImage(this.photo);}
}
@Component({selector:'ns-map',template:`<ActionBar title="Mapa"><NavigationButton text="Menu" (tap)="menu()"/></ActionBar><GridLayout><MapView (ready)="ready($event)" [latitude]="-34.9011" [longitude]="-56.1645" [zoom]="12"/></GridLayout>`})
export class MapComponent {
 menu(){(Application.getRootView() as RadSideDrawer).showDrawer();}
 ready(event:any){const map=event.map || event.object;const marker=new Marker();marker.position={lat:-34.9011,lng:-56.1645};marker.title='Montevideo';map.addMarker(marker);}
}
