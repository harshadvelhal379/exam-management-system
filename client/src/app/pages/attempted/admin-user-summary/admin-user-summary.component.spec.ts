import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminUserSummaryComponent } from './admin-user-summary.component';

describe('AdminUserSummaryComponent', () => {
  let component: AdminUserSummaryComponent;
  let fixture: ComponentFixture<AdminUserSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminUserSummaryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminUserSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
