import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";
import { About } from "./Pages/about/about";
import { InternpolationExample } from "./internpolation-example/internpolation-example";
import { Services } from './Pages/services/services';
import { Contact } from './Pages/contacts/contact';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, About, InternpolationExample, Services, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('My-Second-Angular-Project');
}
