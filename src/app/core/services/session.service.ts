import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth'; // Asegúrate de que la ruta es correcta

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private readonly TIMEOUT = 5 * 60 * 1000;
  private time!: ReturnType<typeof setTimeout>;
  private readonly events = ['mousemove', 'keydown', 'click'];
  private readonly resetTimerBound = this.resetTimer.bind(this);

  constructor(
    private router: Router,
    private authService: AuthService // 👈 Esto es lo que causa el error si falta
  ) {
    this.initListener();
    this.resetTimer();
  }

  private initListener() {
    this.events.forEach(event =>
      window.addEventListener(event, this.resetTimerBound)
    );
  }

  private resetTimer() {
    clearTimeout(this.time);
    this.time = setTimeout(() => this.logout(), this.TIMEOUT);
  }

  private async logout() {
    this.removeListeners();
    await this.authService.logout(); // ✅ Ya no dará error si lo inyectaste bien
    this.router.navigate(['/auth/login']);
  }

  private removeListeners() {
    this.events.forEach(event =>
      window.removeEventListener(event, this.resetTimerBound)
    );
  }
}
