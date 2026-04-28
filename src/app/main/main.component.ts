import { Component, OnDestroy, OnInit } from '@angular/core';
import { interval, Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
})
export class MainComponent implements OnInit, OnDestroy {
  private firstObservableSubscription: Subscription;
  ngOnInit(): void {
    // this.firstObservableSubscription = interval(1000).subscribe((count) => {
    //   console.log(count);
    // });
    const customObservable = new Observable((observer) => {
      let count = 0;
      setInterval(() => {
        observer.next(count);
        if (count == 1) {
          observer.complete();
        }
        if (count > 3) {
          observer.error(new Error('Count is greater than 3'));
        }
        count++;
      }, 1000);
    });

    this.firstObservableSubscription = customObservable.subscribe({
      next: (count) => {
        console.log(count);
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        console.log('Observer completed');
      },
    });
  }

  ngOnDestroy(): void {
    this.firstObservableSubscription.unsubscribe();
  }
}
