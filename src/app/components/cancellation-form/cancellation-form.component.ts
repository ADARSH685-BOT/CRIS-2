import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cancellation-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cancellation-form.component.html',
  styleUrl: './cancellation-form.component.scss'
})
export class CancellationFormComponent {
  @Output() formSubmitted = new EventEmitter<void>();

  transactionType: string = 'Cancellation';
  pnrNumber: string = '';
  trainNumber: string = '';
  captcha: string = '';
  captchaCode: string = '';
  isProcedureRead: boolean = false;
  
  showOtpStep: boolean = false;
  otp: string = '';
  otpSent: boolean = false;
  generatedOtp: string = '';

  constructor() {
    this.generateCaptcha();
  }

  generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    this.captchaCode = '';
    for (let i = 0; i < 6; i++) {
      this.captchaCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  }

  onSubmit() {
    if (!this.isProcedureRead) {
      alert('Please read and accept the cancellation/boarding point change procedure.');
      return;
    }

    if (!this.pnrNumber || !this.trainNumber || !this.captcha) {
      alert('Please fill in all required fields.');
      return;
    }

    if (this.captcha.toUpperCase() !== this.captchaCode) {
      alert('Invalid captcha. Please try again.');
      this.generateCaptcha();
      this.captcha = '';
      return;
    }

    this.showOtpStep = true;
    this.otpSent = true;
    this.generateOtp();
    alert('OTP has been sent to your registered mobile number.');
  }

  generateOtp() {
    this.generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('Generated OTP (for testing):', this.generatedOtp);
  }

  verifyOtp() {
    if (!this.otp || this.otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP.');
      return;
    }

    if (this.otp.length === 6) {
      this.formSubmitted.emit();
      this.resetForm();
    } else {
      alert('Invalid OTP. Please try again.');
      this.otp = '';
    }
  }

  onReset() {
    this.pnrNumber = '';
    this.trainNumber = '';
    this.captcha = '';
    this.isProcedureRead = false;
    this.showOtpStep = false;
    this.otp = '';
    this.otpSent = false;
    this.generateCaptcha();
  }

  resetForm() {
    this.onReset();
  }

  goBackToForm() {
    this.showOtpStep = false;
    this.otp = '';
    this.otpSent = false;
  }

  onOtpKeyPress(event: KeyboardEvent) {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      event.preventDefault();
      return false;
    }
    return true;
  }
}
