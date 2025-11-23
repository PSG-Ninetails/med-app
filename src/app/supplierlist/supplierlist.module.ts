import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SupplierlistPageRoutingModule } from './supplierlist-routing.module';

import { SupplierlistPage } from './supplierlist.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SupplierlistPageRoutingModule
  ],
  declarations: [SupplierlistPage]
})
export class SupplierlistPageModule {}
