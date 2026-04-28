import { Directive, ElementRef, HostBinding, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appBasicHighlight]'
})
export class BasicHighlightDirective {
  @Input() defaultColor : string = 'white';
  @Input() highlightColor : string = 'gray';
@HostBinding('style.backgroundColor') backgroundColor : string = this.defaultColor;
  constructor(private element : ElementRef , private renderer : Renderer2) {
    // this.element.nativeElement.style.backgroundColor = 'lightblue';
    // this.renderer.setStyle(this.element.nativeElement , 'backgroundColor' , 'green');
   }
   @HostListener("mouseenter") mouseEnter(eventData:Event){
    this.backgroundColor =this.highlightColor;
   }
   @HostListener("mouseleave") mouseLeave(eventData:Event){
    this.backgroundColor = this.defaultColor;
   }

}
