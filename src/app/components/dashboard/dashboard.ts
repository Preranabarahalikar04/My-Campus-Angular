import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';
import { StudentForm } from '../student-form/student-form';
import { StudentList } from '../student-list/student-list';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, StudentForm, StudentList],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  students: Student[] = [];
  editingStudent: Student | null = null;
  searchText = '';
  message = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.searchStudents(this.searchText);
  }

  onSearch(): void {
    this.loadStudents();
  }

  onSave(student: Omit<Student, 'id'> | Student): void {
    if ('id' in student) {
      this.studentService.updateStudent(student);
      this.message = 'Student updated successfully.';
    } else {
      this.studentService.addStudent(student);
      this.message = 'Student added successfully.';
    }
    this.editingStudent = null;
    this.loadStudents();
  }

  onEdit(student: Student): void {
    this.editingStudent = { ...student };
    this.message = '';
  }

  onDelete(id: number): void {
    this.studentService.deleteStudent(id);
    this.message = 'Student deleted successfully.';
    this.loadStudents();
  }

  onCancelEdit(): void {
    this.editingStudent = null;
  }
}