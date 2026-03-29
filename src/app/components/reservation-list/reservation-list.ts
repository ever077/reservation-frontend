import { Component, OnInit, inject, signal } from '@angular/core';
import { ReservationService } from '../../services/reservation.service';
import { Reservation, ReservationStatus } from '../../models/reservation.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'

@Component({
  selector: 'app-reservation-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.css'
})
export class ReservationListComponent implements OnInit {
  private reservationService = inject(ReservationService);
  // Exponemos el Enum para que el HTML lo vea
  protected readonly Status = ReservationStatus;
  
  // Usamos signals para un manejo de estado moderno
  reservas = signal<Reservation[]>([]);

  ngOnInit() {
    this.loadReservations();
  }

  loadReservations() {
    this.reservationService.getAll().subscribe(data => this.reservas.set(data));
  }

  cancel(id: string) {
    if (confirm('¿Estás seguro de CANCELAR esta reserva?')) {
      this.reservationService.cancel(id).subscribe(() => this.loadReservations());
    }
  }

  complete(id: string) {
    if (confirm('¿Estás seguro de COMPLETAR esta reserva?')) {
      this.reservationService.complete(id).subscribe(() => this.loadReservations());
    }
  }
}
