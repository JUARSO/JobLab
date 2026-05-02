import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CompanyOnboardingPage } from './company-onboarding.page';
import { CompanyOnboardingPageRoutingModule } from './company-onboarding-routing.module';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, CompanyOnboardingPageRoutingModule],
  declarations: [CompanyOnboardingPage]
})
export class CompanyOnboardingPageModule {}
