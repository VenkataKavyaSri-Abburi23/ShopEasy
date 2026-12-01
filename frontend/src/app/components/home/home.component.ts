import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-home', standalone: true, imports: [RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  constructor(public us: UserService) {}
}
