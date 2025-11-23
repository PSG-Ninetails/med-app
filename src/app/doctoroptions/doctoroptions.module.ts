import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DoctoroptionsPageRoutingModule } from './doctoroptions-routing.module';

import { DoctoroptionsPage } from './doctoroptions.page';

@NgModule({
  imports: [
    CommonModule,
        FormsModule,
        ReactiveFormsModule,
    IonicModule,
    DoctoroptionsPageRoutingModule
  ],
  declarations: [DoctoroptionsPage]
})
export class DoctoroptionsPageModule {}
