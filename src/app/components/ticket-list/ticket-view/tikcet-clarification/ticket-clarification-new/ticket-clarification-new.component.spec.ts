import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketClarificationNewComponent } from './ticket-clarification-new.component';

describe('TicketClarificationNewComponent', () => {
  let component: TicketClarificationNewComponent;
  let fixture: ComponentFixture<TicketClarificationNewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TicketClarificationNewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TicketClarificationNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
