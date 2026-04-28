import {
  AfterViewInit,
  Component,
  computed,
  ElementRef,
  OnInit,
  QueryList,
  signal,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { COURSES } from './Data/db-data';
import { ICourse } from './interfaces/course';
import { CourseCardComponent } from './course-card/course-card.component';
import { AccountService } from './services/account.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements AfterViewInit, OnInit {
  ngAfterViewInit(): void {}
  accounts: any = [];
  title = 'full-demo';
  counter = signal(0);
  multiplier: number = 0;
  derviedCounter = computed(() => {
    const counter = this.counter();
    if (this.multiplier > 10) {
      return counter * 10;
    } else {
      return 0;
    }
  });
  course = signal({
    id: 1,
    title: 'Welcome to Angular Course ',
  });
  newCourses = signal(['Angular', 'rxjs', 'signals']);

  constructor(private accountService: AccountService) {
    const readOnlySignal = this.counter.asReadonly();
  }
  ngOnInit(): void {
    this.accounts = this.accountService.accounts;
  }
  // @ViewChild(CourseCardComponent) card : CourseCardComponent
  // @ViewChild('cardTwoRef',{read :ElementRef}) cardTwo: ElementRef;
  // @ViewChildren(CourseCardComponent) cards : QueryList<CourseCardComponent>;
  // constructor() {
  //   console.log("card" , this.card)
  // }
  // serverElements:any = [{
  //   type: 'server',
  //   name: 'Testserver',
  //   content: 'Just a test!'
  // }];

  // onServerAdded(serverData:{serverName:string,serverContent:string}){
  //   this.serverElements.push({
  //     type: 'server',
  //     name: serverData.serverName,
  //     content: serverData.serverContent
  //   })
  // };
  // onBlueprintAdded(blueprintData:{serverName:string,serverContent:string}){
  //   this.serverElements.push({
  //     type: 'blueprint',
  //     name: blueprintData.serverName,
  //     content: blueprintData.serverContent
  //   })
  // }
  courses = COURSES;
  // coreCourse = COURSES[0];
  // rxjsCourse = COURSES[1];
  // ngRxCourse = COURSES[2];

    onCourseSelected(course:ICourse) {
      // console.log(course);
      // console.log(this.card);
      // console.log("card Two" , this.cardTwo);
    
    };

  // }
  onToggle(isHighlighted: boolean) {
    console.log("Highlight status:", isHighlighted);
    // Add any other logic you need here
  };
  onIncrement() {
    // this.counter.set(this.counter() + 1);
    this.counter.update((value) => value + 1);
    this.multiplier++;
    // this.course().title = 'Mahmoud Vue Course';
    // this.newCourses().push('Hello Vue');
    this.course.set({
      id: 1,
      title: 'New Title',
    });
    this.newCourses.update((courses) => [...courses, 'New Course from Array']);
  }
}
