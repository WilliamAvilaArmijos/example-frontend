import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListComponentAccount } from './list.component';

describe('ListComponent', () => {
  let component: ListComponentAccount;
  let fixture: ComponentFixture<ListComponentAccount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListComponentAccount ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListComponentAccount);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
