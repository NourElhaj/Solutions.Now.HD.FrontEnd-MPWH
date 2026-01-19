import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketAlertComponent } from './ticket-alert.component';

describe('TicketAlertComponent', () => {
  let component: TicketAlertComponent;
  let fixture: ComponentFixture<TicketAlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TicketAlertComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TicketAlertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
