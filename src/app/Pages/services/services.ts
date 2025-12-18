import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterModule],   // ⭐ REQUIRED
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class Services {}
