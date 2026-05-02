import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  mode: 'login' | 'register' = 'login';

  loginEmail = '';
  loginPass = '';
  showLoginPass = false;

  regCompany = '';
  regEmail = '';
  regPass = '';
  showRegPass = false;

  constructor(private router: Router) {}

  doLogin() {
    this.router.navigate(['/tabs']);
  }

  doRegister() {
    this.router.navigate(['/tabs']);
  }
}
