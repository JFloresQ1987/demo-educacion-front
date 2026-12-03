import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassEnrollment } from './class-enrollment';

describe('ClassEnrollment', () => {
  let component: ClassEnrollment;
  let fixture: ComponentFixture<ClassEnrollment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassEnrollment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClassEnrollment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
