import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-core',
  templateUrl: './core.component.html',
  styleUrl: './core.component.scss'
})
export class CoreComponent {
@Output() serverCreated = new EventEmitter<{serverName:string,serverContent:string}>();
@Output() blueprintCreated = new EventEmitter<{serverName:string,serverContent:string}>();
@ViewChild("serverContentInput",{static:true}) serverContentInput : ElementRef;
newServerName="";
newServerContent="";

onAddServer(serverNameInput:HTMLInputElement){
  this.serverCreated.emit({
    serverName:serverNameInput.value,
    serverContent:this.serverContentInput.nativeElement.value
  })
}
onAddBlueprint(serverNameInput:HTMLInputElement){
  this.blueprintCreated.emit({
    serverName:serverNameInput.value,
    serverContent:this.serverContentInput.nativeElement.value
  })
}
}
