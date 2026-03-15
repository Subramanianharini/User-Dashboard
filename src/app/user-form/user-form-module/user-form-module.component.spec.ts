import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserFormModuleComponent } from './user-form-module.component';

describe('UserFormModuleComponent', () => {
  let component: UserFormModuleComponent;
  let fixture: ComponentFixture<UserFormModuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserFormModuleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserFormModuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
