import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { JobListingsPage } from './job-listings.page';
import { JobListingsPageRoutingModule } from './job-listings-routing.module';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, JobListingsPageRoutingModule],
  declarations: [JobListingsPage]
})
export class JobListingsPageModule {}
