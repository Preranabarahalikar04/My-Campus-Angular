import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  @Input() students: Student[] = [];
  @Output() edit = new EventEmitter<Student>();
  @Output() delete = new EventEmitter<number>();

  onEdit(student: Student): void {
    this.edit.emit(student);
  }

  onDelete(student: Student): void {
    if (confirm(`Delete ${student.fullName}?`)) {
      this.delete.emit(student.id);
    }
  }
}