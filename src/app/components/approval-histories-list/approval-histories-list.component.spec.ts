import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovalHistoriesListComponent } from './approval-histories-list.component';

describe('ApprovalHistoriesComponent', () => {
  let component: ApprovalHistoriesListComponent;
  let fixture: ComponentFixture<ApprovalHistoriesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ApprovalHistoriesListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ApprovalHistoriesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
