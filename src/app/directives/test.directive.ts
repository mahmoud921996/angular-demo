import {
  Directive,
  ElementRef,
  HostBinding,
  HostListener,
  Input,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appTest]',
})
export class TestDirective {
  @Input('defaultcolor') defColor: string = 'blue';
  constructor(private element: ElementRef, private render: Renderer2) {
    // this.element.nativeElement.style.color = 'red';
    // this.render.setStyle(this.element.nativeElement , 'color' , 'green');
  }
  @HostBinding('style.color') color: string = this.defColor;
  // @HostBinding('className') className: string = 'special';
  // @HostBinding('class.special')
  // get getClass() {
  //   return true;
  // }

  @HostListener('mouseenter') mouseenter(event: Event) {
    this.color = 'red';
  }
  @HostListener('mouseleave') mouseleave(event: Event) {
    this.color = this.defColor;
  }
}
