import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecapTdfComponent } from './recap-tdf.component';

describe('RecapTdfComponent', () => {
  let component: RecapTdfComponent;
  let fixture: ComponentFixture<RecapTdfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecapTdfComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RecapTdfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
