import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GestionCourse } from '../services/gestion-course';
import { AlertController, ToastController } from '@ionic/angular';
import { Course } from '../models/course.model';

@Component({
  selector: 'app-details-course',
  templateUrl: './details-course.page.html',
  styleUrls: ['./details-course.page.scss'],
  standalone: false,
})
export class DetailsCoursePage implements OnInit {
  selectedCourse: Course;
  private actRoute = inject(ActivatedRoute);
  private courseSer = inject(GestionCourse);
  private router = inject(Router);
  private alertCtrl = inject(AlertController);
  private toastController = inject(ToastController);
  ngOnInit() {
    this.selectedCourse = this.courseSer.getCourseById(
      this.actRoute.snapshot.paramMap.get('id')
    );
  }

  async presentAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmation',
      message: 'Etes vous sûr de vouloir supprimer ce cours?',
      buttons: [
        'Non',
        {
          text: 'Oui',
          handler: () => {
            this.courseSer.deleteCourse(
              this.actRoute.snapshot.paramMap.get('id')
            );
            this.presentToast();
            this.router.navigateByUrl('/home');
          },
        },
      ],
    });

    await alert.present();
  }

  async presentToast() {
    const toast = await this.toastController.create({
      message: 'Cours supprimé avec succès',
      duration: 1500,
      position: 'bottom',
      color: 'danger',
    });

    await toast.present();
  }
}
