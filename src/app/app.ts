import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// T-hakked mn had l-paths mzyan
import { HeaderComponent } from './components/header/header';
import { ToastComponent } from './components/toast/toast';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, 
    HeaderComponent, // Ila baqi l-hmar hna, t-hakked mn l-export f l-fichier dyalou
    ToastComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent { }