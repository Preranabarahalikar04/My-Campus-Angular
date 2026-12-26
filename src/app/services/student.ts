import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [
    { id: 1, fullName: 'Prerana Barahalikar', email: 'preranab@gmail.com', course: 'Angular', age: 21 },
    { id: 2, fullName: 'Priyanka Kamble', email: 'priyankak@gmail.com', course: 'Spring Boot', age: 22 }
  ];

  private nextId = 3;

  getAllStudents(): Student[] {
    return [...this.students];
  }

  addStudent(student: Omit<Student, 'id'>): void {
    this.students.push({ ...student, id: this.nextId++ });
  }

  updateStudent(updated: Student): void {
    const index = this.students.findIndex(s => s.id === updated.id);
    if (index !== -1) {
      this.students[index] = updated;
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }

  searchStudents(keyword: string): Student[] {
    const key = keyword.toLowerCase().trim();
    if (!key) return this.getAllStudents();
    return this.students.filter(s =>
      s.fullName.toLowerCase().includes(key) ||
      s.email.toLowerCase().includes(key) ||
      s.course.toLowerCase().includes(key)
    );
  }
}