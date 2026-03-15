import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form-module',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form-module.component.html',
  styleUrls: ['./user-form-module.component.css']
})
export class UserFormModuleComponent {

  @Output() userAdded = new EventEmitter<any>();
  @Output() close = new EventEmitter<void>();

  constructor(private fb: FormBuilder) {}

  userForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    role: ['', Validators.required]
  });

  submit() {

    if (this.userForm.valid) {
      this.userAdded.emit(this.userForm.value);
      this.userForm.reset();   // optional: clear form
    }

  }

}