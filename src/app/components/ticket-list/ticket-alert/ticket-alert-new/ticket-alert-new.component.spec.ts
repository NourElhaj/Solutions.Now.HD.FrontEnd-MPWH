import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketAlertNewComponent } from './ticket-alert-new.component';

describe('TicketAlertNewComponent', () => {
  let component: TicketAlertNewComponent;
  let fixture: ComponentFixture<TicketAlertNewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TicketAlertNewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TicketAlertNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
