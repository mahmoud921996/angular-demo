import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  constructor() {}

  accounts = [
    { name: 'Master Account', status: 'active' },
    { name: 'Test Account', status: 'inactive' },
    { name: 'Hidden Account', status: 'unknown' },
  ];
  addAccount(name: string, status: string) {
    this.accounts.push({ name, status });
  }
  updateStatus(id: number, newStatus: string) {
    this.accounts[id].status = newStatus;
  }
}
