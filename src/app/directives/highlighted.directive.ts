import { Directive, EventEmitter, HostBinding, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appHighlighted]',
  exportAs :'high'
})
export class HighlightedDirective {
  @Input() isHighlighted : boolean = false
  @Output() toggleHighlight = new EventEmitter();

  constructor() {

    console.log("directive created")
   }
  //  @HostBinding('className')
  //  get getClass(){
  //    return 'highlighted'
  //  }
@HostBinding('class.highlighted')
get getClass(){
  return this.isHighlighted
}
@HostListener('mouseover')
mouseover(){
  this.isHighlighted = true
  this.toggleHighlight.emit(this.isHighlighted)
}
@HostListener('mouseleave')
mouseleave(){
  this.isHighlighted = false
  this.toggleHighlight.emit(this.isHighlighted)
}
toggle(){
  this.isHighlighted = !this.isHighlighted
  this.toggleHighlight.emit(this.isHighlighted)
}
}
