import { Component } from '@angular/core';
import { Person } from './biodata.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  profile: Person;

  constructor() {
    this.profile = new Person(
      'Hilmy Hanif', 
      23, 
      'hilmy@gmail.com',
      'Jakarta, Indonesia'
    );
  }
}
