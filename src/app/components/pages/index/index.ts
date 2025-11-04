import { Component, inject } from '@angular/core';
import { User } from '../../../interfaces/user';
import { UserService } from '../../../services/user-service';
import { UserCard } from '../../user-card/user-card';

@Component({
  selector: 'app-index',
  imports: [UserCard],
  templateUrl: './index.html',
  styleUrl: './index.scss',
})
export class Index {
  users: User[] = [];
  userService: UserService = inject(UserService);

  constructor() {
    this.users = this.userService.getAllUsers();
  }
}
