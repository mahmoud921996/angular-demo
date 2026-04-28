import { Component, EventEmitter, Output } from '@angular/core';
import { LoggingService } from '../services/logging.service';
import { AccountService } from '../services/account.service';

@Component({
  selector: 'app-new-account',
  templateUrl: './new-account.component.html',
  styleUrl: './new-account.component.scss'
})
export class NewAccountComponent {
// @Output() accountAdded = new EventEmitter<{name:string , status:string}>();


constructor(private loggingService : LoggingService , private accountService : AccountService)
{

}
onCreateAccount(accountName:string , accountStatus:string) {
  // this.accountAdded.emit({
  //   name:accountName,
  //   status:accountStatus
  // })
  this.accountService.addAccount(accountName , accountStatus)
  this.loggingService.logStatusChanged(accountStatus)
}
}
