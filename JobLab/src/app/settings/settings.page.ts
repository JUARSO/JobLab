import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { PlanService, PlanId } from '../services/plan.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule]
})
export class SettingsPage {
  constructor(
    private router: Router,
    public planService: PlanService,
    private toastCtrl: ToastController
  ) {}

  async selectPlan(id: PlanId) {
    if (this.planService.activePlanId === id) return;
    this.planService.activate(id);
    const plan = this.planService.activePlan;
    const toast = await this.toastCtrl.create({
      message: `Plan ${plan?.name} activado correctamente`,
      duration: 2500,
      color: 'success',
      position: 'bottom',
      icon: 'checkmark-circle-outline',
      cssClass: 'jl-toast'
    });
    await toast.present();
  }

  logout() {
    this.planService.cancel();
    this.router.navigate(['/']);
  }

  formatLimit(n: number): string {
    return n === Infinity ? 'ilimitadas' : String(n);
  }

  async cancelPlan() {
    this.planService.cancel();
    const toast = await this.toastCtrl.create({
      message: 'Plan cancelado',
      duration: 2500,
      color: 'medium',
      position: 'bottom',
      icon: 'close-circle-outline',
      cssClass: 'jl-toast'
    });
    await toast.present();
  }
}
