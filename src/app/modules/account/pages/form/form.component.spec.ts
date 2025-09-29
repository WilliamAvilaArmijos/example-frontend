import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormComponentAccount } from './form.component';

describe('FormComponent', () => {
  let component: FormComponentAccount;
  let fixture: ComponentFixture<FormComponentAccount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormComponentAccount ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormComponentAccount);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
