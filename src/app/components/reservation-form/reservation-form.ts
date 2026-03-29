import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Reservation } from '../../models/reservation.model';
import { ReservationService } from '../../services/reservation.service';
import { Router } from '@angular/router';
import { signal } from '@angular/core';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css'
})
export class ReservationFormComponent {
  private fb = inject(FormBuilder);
  private reservationService = inject(ReservationService);
  private router = inject(Router);

  // Señal para manejar el mensaje de error
  errorMessage = signal<string | null>(null);

  // Definimos una expresión regular para correos más reales
  emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;

  // Definimos el formulario con validaciones
  reservationForm = this.fb.group({
    customerName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
    phone: [''],
    date: ['', Validators.required],
    time: ['', Validators.required],
    service: ['', Validators.required],
    message: ['']
  });

  onSubmit() {
    if (this.reservationForm.valid) {
      this.errorMessage.set(null); // Limpiamos errores previos antes de intentar

      const newReservation: Reservation = {
        customerName: this.reservationForm.value.customerName!,
        email: this.reservationForm.value.email!,
        phone: this.reservationForm.value.phone?.trim() || undefined,
        date: this.reservationForm.value.date!,
        time: this.reservationForm.value.time!,
        service: this.reservationForm.value.service!,
        message: this.reservationForm.value.message ?? undefined,
      };

      this.reservationService.create(newReservation).subscribe({
        next: (reservaCreada) => {
          this.reservationForm.reset();
          // Opcional: volver a la lista después de crear
          this.router.navigate(['/']);
        },
        error: (err) => {
          // Manejo inteligente del mensaje
          if (err.status === 400) {
            this.errorMessage.set('Ya existe una reserva para ese horario o los datos son inválidos.');
          } else {
            this.errorMessage.set('Ocurrió un error inesperado. Inténtalo más tarde.');
          }
        }
      });
    }
  }
}
