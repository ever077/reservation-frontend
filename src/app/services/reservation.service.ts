import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Reservation } from '../models/reservation.model';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /** Obtiene la lista completa de reservaciones */
  getAll(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(this.baseUrl);
  }

  /** Crea una nueva reservación */
  create(reservation: Reservation): Observable<Reservation> {
    return this.http.post<Reservation>(this.baseUrl, reservation);
  }

  /** Cancela una reserva existente cambiando su estado a CANCELED */
  cancel(id: string): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/cancel`, {});
  }

  /** Completa una reserva existente cambiando su estado a COMPLETED */
  complete(id: string): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/complete`, {});
  }
}
