import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  password: string;
  active: boolean;
  showPassword: boolean;
}

@Component({
  selector: 'app-team',
  templateUrl: './team.page.html',
  styleUrls: ['./team.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class TeamPage implements OnInit {
  members: TeamMember[] = [];
  newName = '';
  newEmail = '';
  newPassword = '';
  newRole = 'Recruiter';
  roles = ['Admin', 'Recruiter', 'Viewer'];

  constructor(
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.loadMembers();
  }

  loadMembers() {
    const stored = localStorage.getItem('teamMembers');
    this.members = stored
      ? JSON.parse(stored).map((m: TeamMember) => ({ ...m, showPassword: false }))
      : [];
  }

  saveMembers() {
    const toStore = this.members.map(({ showPassword, ...m }) => m);
    localStorage.setItem('teamMembers', JSON.stringify(toStore));
  }

  generatePassword(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$';
    return Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  }

  fillGeneratedPassword() {
    this.newPassword = this.generatePassword();
  }

  async addMember() {
    const name = this.newName.trim();
    const email = this.newEmail.trim();
    const password = this.newPassword.trim();
    if (!name || !email || !password) return;

    const member: TeamMember = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
      name,
      email,
      role: this.newRole,
      password,
      active: true,
      showPassword: false
    };

    this.members = [...this.members, member];
    this.saveMembers();
    this.newName = '';
    this.newEmail = '';
    this.newPassword = '';
    this.newRole = 'Recruiter';

    await this.showToast(`${name} agregado al equipo`, 'success', 'person-add-outline');
  }

  async confirmRemoveMember(member: TeamMember) {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar miembro',
      message: `¿Deseas eliminar a <strong>${member.name}</strong> del equipo? Esta acción no se puede deshacer.`,
      cssClass: 'jl-alert',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          cssClass: 'alert-btn-danger',
          handler: async () => {
            this.members = this.members.filter(m => m.id !== member.id);
            this.saveMembers();
            await this.showToast(`${member.name} eliminado del equipo`, 'danger', 'trash-outline');
          }
        }
      ]
    });
    await alert.present();
  }

  private async showToast(message: string, color: string, icon: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2500,
      color,
      position: 'bottom',
      icon,
      cssClass: 'jl-toast'
    });
    await toast.present();
  }

  getMemberInitials(name: string): string {
    return name
      .split(' ')
      .slice(0, 2)
      .map(n => n[0]?.toUpperCase() ?? '')
      .join('');
  }

  getRoleColor(role: string): string {
    const map: Record<string, string> = {
      Admin: 'danger',
      Recruiter: 'primary',
      Viewer: 'medium'
    };
    return map[role] ?? 'medium';
  }
}
