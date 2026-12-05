import { Component } from '@angular/core';
import { AuthService } from 'app/core';


@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
  standalone: true,
  imports: [
    
  ],
})
export class MainComponent {
  nombre = "";
  rol = "";

  constructor(private readonly authService: AuthService) {
    this.nombre = this.authService.getAuthFromSessionStorage()?.nombre ?? '';
    this.rol = this.authService.getRoleInfoByToken()?.roleName ?? '';
  }
  
}
