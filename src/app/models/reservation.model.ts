export enum ReservationStatus {
    ACTIVE = 'ACTIVE',
    CANCELED = 'CANCELED',
    COMPLETED = 'COMPLETED'
}

export interface Reservation {
    id?: string;
    customerName: string;
    email: string;
    phone?: string;
    message?: string;
    date: string;
    time: string;
    service: string;
    status?: ReservationStatus;
    createdAt?: Date;
    updatedAt?: Date;
  }
  