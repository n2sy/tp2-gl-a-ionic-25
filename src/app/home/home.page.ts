import { Component, inject } from '@angular/core';
import { GestionCourse } from '../services/gestion-course';
import { Course } from '../models/course.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
  //providers: [GestionCourse],
})
export class HomePage {
  tabCourses: Course[] = [];
  //   constructor(private gestionCourse: GestionCourse) {}
  private gestionCourse = inject(GestionCourse);

  ngOnInit() {
    this.tabCourses = this.gestionCourse.getAllCourses();
  }
}
