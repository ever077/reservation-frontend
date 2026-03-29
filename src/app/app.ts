import { Component, signal } from '@angular/core';
import { ReservationListComponent } from './components/reservation-list/reservation-list'
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReservationListComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
