import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  AfterViewInit,
  ContentChild,
  AfterContentInit,
  ContentChildren,
  QueryList,
  ElementRef,
  TemplateRef,
  ViewEncapsulation,
} from '@angular/core';
import { ICourse } from '../interfaces/course';
import { CourseImageComponent } from '../course-image/course-image.component';
@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.scss',
  encapsulation: ViewEncapsulation.Emulated,
})
export class CourseCardComponent implements AfterViewInit, AfterContentInit {
  @Input() course: ICourse;
  @Output() courseSelected = new EventEmitter<ICourse>();
  @ContentChild('courseImage') image: any;
  @ContentChildren(CourseImageComponent, { read: ElementRef })
  images: QueryList<ElementRef>;
  @Input() noImageTpl: TemplateRef<any>;
  onCourseView() {
    this.courseSelected.emit(this.course);
  }
  ngAfterViewInit(): void {
    console.log(this.image);
  }
  ngAfterContentInit(): void {
    console.log('images', this.images);
  }
}
