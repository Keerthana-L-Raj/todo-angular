import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,Router],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';

constructor(private router: Router) {} 
  onLogin() {
    if (this.email && this.password) {
      alert('Logged in successfully');
     this.router.navigate(['/']); 
    } else {
      alert('Please enter email and password');
    }
  }
}
