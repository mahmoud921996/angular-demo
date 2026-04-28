import { Component } from '@angular/core';

@Component({
  selector: 'app-server',
  templateUrl: './server.component.html',
  styleUrl: './server.component.scss'
})
export class ServerComponent {
serverId : number = 10;
serverStatus:string = "online";
allowedServer:boolean = true;
serverCreationStatus : string = "No server was created!";
serverName: string = "Test Server";
isServerCreated  : boolean = false;
backgroundColor : string = "red";
hasSuccess : boolean = true;
hasSpecial : boolean = true;
hasError : boolean = false;
serverStyles={
  'background-color':this.backgroundColor === "green" ? 'green' : 'blue',
  'font-weight':'bold',
  "color":"white"
}
serverCLasses = {
  'success':this.hasSuccess,
  'error':this.hasError
  ,'special':this.hasSpecial
}
servers=['server1','server2'];

persons=[{
  name :"Mahmoud",
  id:1
},{
  name:"Laila",
  id:2
}]

getServerStatus() {
  return this.serverStatus;
}
onServerCreated() {
  this.servers.push(this.serverName);
  this.isServerCreated = true;
  this.serverCreationStatus = "Server was created! with id : " + this.serverId;
}
}
