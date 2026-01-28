import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface TicketDetails {
  pnrNumber: string;
  trainNumber: string;
  trainName: string;
  journeyFrom: string;
  journeyTo: string;
  date: string;
  class: string;
  coachBerth: string;
  passengers: number;
  fare: number;
  scheduledDeparture: string;
  scheduledArrival: string;
  status: string;
}

@Component({
  selector: 'app-ticket-details-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket-details-modal.component.html',
  styleUrl: './ticket-details-modal.component.scss'
})
export class TicketDetailsModalComponent {
  @Input() ticketDetails: TicketDetails | null = null;
  @Input() isVisible: boolean = false;
  @Output() closeModal = new EventEmitter<void>();
  @Output() cancelTicket = new EventEmitter<void>();

  onClose() {
    this.closeModal.emit();
  }

  onCancelTicket() {
    this.cancelTicket.emit();
  }

  onBackdropClick(event: Event) {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.onClose();
    }
  }
}
