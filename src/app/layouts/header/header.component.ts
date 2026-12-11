import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ApiService } from 'src/app/core/services/api/api.service';
import { SidebarService } from 'src/app/shared/services/sidebar.service';
import { throwError } from 'rxjs';
import {catchError, retry} from 'rxjs/operators';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  path: string;
  responsiveWatcher: Subscription;
  topGap = 56;
  username: any = "admin";
  /* Assigned in the constructor below but never declared, which fails the
     build with TS2339. Same shape as ApiService.ipAddress. */
  ipAddress: any;

  
  
  
  constructor(
    private route: Router,
    public apiService: ApiService,
    private sidebarService: SidebarService
  ) {
    this.route.events.subscribe((val) => {
      this.path = this.route.url.split('?')[0];
    });
    this.ipAddress =  localStorage.getItem('ipAddress');
  }


  ngOnInit(): void {
    /*this.authService.getCurrentUserData(false)
    .subscribe(
      value => this.username = value.username
    );*/
    
  }

  toggleSideNav() {
    this.sidebarService.toggle();
  }

  

}
