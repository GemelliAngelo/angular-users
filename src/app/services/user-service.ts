import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: User[] = [
    { firstName: 'Liam', lastName: 'Johnson', age: 24 },
    { firstName: 'Emma', lastName: 'Williams', age: 29 },
    { firstName: 'Noah', lastName: 'Brown', age: 31 },
    { firstName: 'Olivia', lastName: 'Jones', age: 22 },
    { firstName: 'Ethan', lastName: 'Garcia', age: 27 },
    { firstName: 'Ava', lastName: 'Miller', age: 33 },
    { firstName: 'Mason', lastName: 'Davis', age: 26 },
    { firstName: 'Sophia', lastName: 'Rodriguez', age: 21 },
    { firstName: 'Logan', lastName: 'Martinez', age: 30 },
    { firstName: 'Isabella', lastName: 'Hernandez', age: 28 },
    { firstName: 'Lucas', lastName: 'Lopez', age: 25 },
    { firstName: 'Mia', lastName: 'Gonzalez', age: 23 },
    { firstName: 'James', lastName: 'Wilson', age: 34 },
    { firstName: 'Charlotte', lastName: 'Anderson', age: 20 },
    { firstName: 'Benjamin', lastName: 'Thomas', age: 32 },
    { firstName: 'Amelia', lastName: 'Taylor', age: 27 },
    { firstName: 'Alexander', lastName: 'Moore', age: 29 },
    { firstName: 'Harper', lastName: 'Jackson', age: 24 },
    { firstName: 'Henry', lastName: 'Martin', age: 35 },
    { firstName: 'Evelyn', lastName: 'Lee', age: 22 },
  ];

  getAllUsers(): User[] {
    return this.users;
  }
}
