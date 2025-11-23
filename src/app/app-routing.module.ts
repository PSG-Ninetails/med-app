import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
      path: 'login',
      loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
    },
    {
        path: 'register',
        loadChildren: () => import('./register/register.module').then(m => m.RegisterPageModule)
    },
    {
        path: 'patient',
        loadChildren: () => import('./patient/patient.module').then(m => m.PatientPageModule)
    },
    {
        path: 'doctor',
        loadChildren: () => import('./doctor/doctor.module').then(m => m.DoctorPageModule)
    },
    {
        path: 'doctoroptions',
        loadChildren: () => import('./doctoroptions/doctoroptions.module').then(m => m.DoctoroptionsPageModule)
    },
    {
        path: 'pnotifications',
        loadChildren: () => import('./pnotifications/pnotifications.module').then(m => m.PnotificationsPageModule)
    },
    {
        path: 'supplierlist',
        loadChildren: () => import('./supplierlist/supplierlist.module').then(m => m.SupplierlistPageModule)
    },
    {
        path: 'visited',
        loadChildren: () => import('./visited/visited.module').then(m => m.VisitedPageModule)
    },  {
    path: 'docapt',
    loadChildren: () => import('./docapt/docapt.module').then( m => m.DocaptPageModule)
  },
  {
    path: 'patapt',
    loadChildren: () => import('./patapt/patapt.module').then( m => m.PataptPageModule)
  }


];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
