import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CompanyOnboardingPage } from './company-onboarding.page';

const routes: Routes = [{ path: '', component: CompanyOnboardingPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CompanyOnboardingPageRoutingModule {}
