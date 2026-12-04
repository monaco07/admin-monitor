import { Component, inject, OnInit, signal, Signal } from '@angular/core'
import { ApiService } from './api.service'
import { HeaderComponent } from "../header/header.component";
import { DashComponent } from "../dash/dash.component";
import { PushListComponent } from '../push-list/push-list.component';
import { PushAddComponent } from '../push-add/push-add.component';

@Component({
  imports: [HeaderComponent, DashComponent, PushListComponent, PushAddComponent],
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit{
  private apiService = inject(ApiService)

  protected data = signal("")

  ngOnInit(): void {
    console.log("INIT")
  }

}
