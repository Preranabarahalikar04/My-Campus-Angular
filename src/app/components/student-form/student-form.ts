import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  @Output() save = new EventEmitter<Omit<Student, 'id'> | Student>();
  @Output() cancelEdit = new EventEmitter<void>();

  form: FormGroup;
  editingId: number | null = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(15), Validators.max(60)]]
    });
  }

  @Input() set editingStudent(student: Student | null) {
    if (student) {
      this.editingId = student.id;
      this.form.patchValue(student);
    } else {
      this.editingId = null;
      this.form.reset();
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.value;
    if (this.editingId !== null) {
      this.save.emit({ ...value, id: this.editingId });
    } else {
      this.save.emit(value);
    }
    this.form.reset();
    this.editingId = null;
  }

  onCancel(): void {
    this.form.reset();
    this.editingId = null;
    this.cancelEdit.emit();
  }
}