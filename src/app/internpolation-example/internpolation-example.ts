import { Component } from '@angular/core';

@Component({
  selector: 'app-internpolation-example',
  imports: [],
  templateUrl: './internpolation-example.html',
  styleUrl: './internpolation-example.css',
})
export class InternpolationExample {
  cards = Array(6);
  a=10;
  b=4;

  person={
    name: 'John Doe',
    email: 'abc@gmail.com',
    colg: 'NeST'
  };
}
