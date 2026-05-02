import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { SettingsPage } from './settings.page';
import { SettingsPageRoutingModule } from './settings-routing.module';

@NgModule({
  imports: [CommonModule, IonicModule, RouterModule, SettingsPageRoutingModule],
  declarations: [SettingsPage]
})
export class SettingsPageModule {}
