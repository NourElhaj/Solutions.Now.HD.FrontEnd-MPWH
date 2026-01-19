import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TikcetClarificationComponent } from './tikcet-clarification.component';

describe('TikcetClarificationComponent', () => {
  let component: TikcetClarificationComponent;
  let fixture: ComponentFixture<TikcetClarificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TikcetClarificationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TikcetClarificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
