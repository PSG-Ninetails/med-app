import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DocaptPageRoutingModule } from './docapt-routing.module';

import { DocaptPage } from './docapt.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DocaptPageRoutingModule
  ],
  declarations: [DocaptPage]
})
export class DocaptPageModule {}
