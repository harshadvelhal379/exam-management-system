import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserAttemptTableComponent } from './user-attempt-table.component';

describe('UserAttemptTableComponent', () => {
  let component: UserAttemptTableComponent;
  let fixture: ComponentFixture<UserAttemptTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserAttemptTableComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserAttemptTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
