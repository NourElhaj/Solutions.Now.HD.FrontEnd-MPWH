import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TikcetSolutionComponent } from './tikcet-solution.component';

describe('TikcetSolutionComponent', () => {
  let component: TikcetSolutionComponent;
  let fixture: ComponentFixture<TikcetSolutionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TikcetSolutionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TikcetSolutionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
