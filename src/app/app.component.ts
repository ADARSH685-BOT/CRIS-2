import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CancellationFormComponent } from './components/cancellation-form/cancellation-form.component';
import { SampleTicketComponent } from './components/sample-ticket/sample-ticket.component';
import { CancellationProcedureComponent } from './components/cancellation-procedure/cancellation-procedure.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CancellationFormComponent,
    SampleTicketComponent,
    CancellationProcedureComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  currentDate: string = '';
  currentView: 'form' | 'ticketDetails' | 'completed' = 'form';
  showConfirmationPopup: boolean = false;
  
  ticketData = {
    pnrNumber: '2500006322',
    trainNumber: '12562',
    trainName: 'SWTANTRTA S EXP',
    fromStation: 'NEW DELHI',
    toStation: 'JAYNAGAR',
    quota: 'GN',
    boardingStation: 'NEW DELHI',
    bookingAmount: '4460',
    refundAmount: '4040',
    voucherAmount: '0',
    rtcAmount: '0',
    journeyDate: '18-02-2026',
    journeyClass: '2A',
    reservationUpto: 'JAYNAGAR',
    deductedAmount: '420',
    noOfCancelPassenger: '2',
    numberOfPassenger: '2',
    cancellationDate: '',
    passengers: [
      { slNo: 1, name: 'TESTA', age: 23, gender: 'M', bookingStatus: 'CNF/A2/7', currentStatus: 'CNF/', selected: false },
      { slNo: 2, name: 'TESTB', age: 32, gender: 'F', bookingStatus: 'CNF/A2/8', currentStatus: 'CNF/', selected: false }
    ]
  };

  constructor() {
    this.updateDate();
  }

  updateDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = now.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    this.currentDate = `${day}-${month}-${year} [${hours}:${minutes}:${seconds} IST]`;
    
    setInterval(() => this.updateDate(), 1000);
  }

  onFormSubmit() {
    this.currentView = 'ticketDetails';
  }

  onTicketSubmit() {
    this.showConfirmationPopup = true;
  }

  onConfirmCancel() {
    this.showConfirmationPopup = false;
    // Set cancellation date
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    this.ticketData.cancellationDate = `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
    
    // Update passenger status to CAN/
    this.ticketData.passengers.forEach(p => {
      p.currentStatus = 'CAN/';
    });
    
    this.currentView = 'completed';
  }

  onCancelPopup() {
    this.showConfirmationPopup = false;
  }

  onBack() {
    if (this.currentView === 'ticketDetails') {
      this.currentView = 'form';
    } else if (this.currentView === 'completed') {
      this.currentView = 'form';
    }
  }

  onPrintTicket() {
    window.print();
  }
}
