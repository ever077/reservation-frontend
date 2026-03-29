import { Routes } from '@angular/router';
import { ReservationListComponent } from './components/reservation-list/reservation-list';
import { ReservationFormComponent } from './components/reservation-form/reservation-form';

export const routes: Routes = [
    { path: '', component: ReservationListComponent }, // Ruta inicial (lista)
    { path: 'new', component: ReservationFormComponent }, // Ruta del formulario
    { path: '**', redirectTo: '' } // Si escriben cualquier otra cosa, vuelve a la lista
];
