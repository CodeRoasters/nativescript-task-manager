import { PushService } from './services/push.service';
import { Component, ViewChild, ElementRef } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
@Component({selector: 'ns-app', templateUrl: './app.component.html'})
export class AppComponent {
 @ViewChild('drawer') drawer!: ElementRef<RadSideDrawer>;
 constructor(private router: RouterExtensions, private push: PushService) { this.push.initialize().catch(() => {}); }
 go(path: string) { this.drawer.nativeElement.closeDrawer(); this.router.navigate([path]); }
}
