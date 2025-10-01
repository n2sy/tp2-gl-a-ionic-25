import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActionSheetController, ToastController } from '@ionic/angular';
import { Photos } from '../services/photos';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.page.html',
  styleUrls: ['./add-course.page.scss'],
  standalone: false,
})
export class AddCoursePage implements OnInit {
  addForm = new FormGroup({
    title: new FormControl('title par défaut', Validators.required),
    author: new FormControl('', Validators.required),
    logo: new FormControl('', Validators.required),
    keywords: new FormControl([]),
    images: new FormControl([]),
  });
  private toastController = inject(ToastController);
  private sheetCtrl = inject(ActionSheetController);
  private photosSer = inject(Photos);
  inputKeywords: string = '';
  constructor() {}

  addKeyword() {
    if (this.inputKeywords == ' ') {
      this.presentToast('Vuos ne pouvez pas saisir de mot-clé vide');
    } else {
      if (this.Keywords.indexOf(this.inputKeywords) == -1) {
        this.Keywords.push(this.inputKeywords);
      } else {
        this.presentToast('Mot-clé existant !');
      }
    }
    this.inputKeywords = '';
  }

  deleteKeyword(keywordToDelete) {
    let i = this.Keywords.indexOf(keywordToDelete);
    this.Keywords.splice(i);
  }

  submitHandler() {
    console.log(this.addForm.value);
  }

  get Logo() {
    return this.addForm.get('logo').value;
  }
  get Keywords() {
    return this.addForm.get('keywords').value;
  }

  ngOnInit() {}

  async presentActionSheet() {
    const actionSheet = await this.sheetCtrl.create({
      header: 'Ajouter une photo',
      buttons: [
        {
          text: 'Prendre une photo',
          icon: 'camera',
          handler: () => {},
        },
        {
          text: 'Choisir depuis la galerie',
          icon: 'image',
        },
      ],
    });

    await actionSheet.present();
  }

  async presentToast(msg) {
    const toast = await this.toastController.create({
      message: msg,
      duration: 1500,
      position: 'bottom',
      color: 'primary',
    });

    await toast.present();
  }
}
