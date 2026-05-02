import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { PrimeNG } from 'primeng/config';
import { PlanService } from '../services/plan.service';

export type MatchCategory = 'top' | 'potential' | 'no-match';
export type CandidateStatus = 'active' | 'scheduled' | 'discarded';

export interface Candidate {
  id: number;
  name: string;
  initials: string;
  title: string;
  experience: number;
  score: number;
  skills: string[];
  aiReason: string;
  category: MatchCategory;
  avatarColor: string;
  note: string;
  status: CandidateStatus;
  interviewDate: string;
  expanded: boolean;
}

@Component({
  selector: 'app-candidate-ranking',
  templateUrl: './candidate-ranking.page.html',
  styleUrls: ['./candidate-ranking.page.scss'],
  standalone: false
})
export class CandidateRankingPage {
  activeFilter = 'top';
  jobTitle = 'Senior Frontend Developer';

  readonly CIRCUMFERENCE = 2 * Math.PI * 28;

  candidates: Candidate[] = [
    {
      id: 1,
      name: 'Carlos Méndez',
      initials: 'CM',
      title: 'Frontend Tech Lead',
      experience: 6,
      score: 95,
      skills: ['React', 'TypeScript', 'Next.js'],
      aiReason: 'Experiencia sólida en React y liderazgo técnico de equipos remotos',
      category: 'top',
      avatarColor: '#6C63FF',
      note: '',
      status: 'active',
      interviewDate: '',
      expanded: false
    },
    {
      id: 2,
      name: 'Ana García',
      initials: 'AG',
      title: 'Senior Frontend Developer',
      experience: 8,
      score: 92,
      skills: ['Vue.js', 'Angular', 'AWS'],
      aiReason: 'Domina el stack requerido con arquitectura frontend escalable',
      category: 'top',
      avatarColor: '#FF6B9D',
      note: '',
      status: 'active',
      interviewDate: '',
      expanded: false
    },
    {
      id: 3,
      name: 'Luis Herrera',
      initials: 'LH',
      title: 'Frontend Developer',
      experience: 5,
      score: 87,
      skills: ['React', 'Redux', 'GraphQL'],
      aiReason: 'Perfil completo con experiencia en GraphQL y testing avanzado',
      category: 'top',
      avatarColor: '#00D4AA',
      note: '',
      status: 'active',
      interviewDate: '',
      expanded: false
    },
    {
      id: 4,
      name: 'Miguel Torres',
      initials: 'MT',
      title: 'Full Stack Developer',
      experience: 4,
      score: 74,
      skills: ['React', 'Node.js', 'MongoDB'],
      aiReason: 'Buen perfil frontend, requiere fortalecer TypeScript y testing',
      category: 'potential',
      avatarColor: '#FF8C42',
      note: '',
      status: 'active',
      interviewDate: '',
      expanded: false
    },
    {
      id: 5,
      name: 'Sofía Reyes',
      initials: 'SR',
      title: 'Web Developer',
      experience: 3,
      score: 68,
      skills: ['JavaScript', 'CSS', 'Bootstrap'],
      aiReason: 'Cumple experiencia mínima pero stack difiere de los requerimientos',
      category: 'potential',
      avatarColor: '#9C27B0',
      note: '',
      status: 'active',
      interviewDate: '',
      expanded: false
    },
    {
      id: 6,
      name: 'Pedro Castillo',
      initials: 'PC',
      title: 'Junior Developer',
      experience: 1,
      score: 38,
      skills: ['HTML', 'CSS', 'JavaScript'],
      aiReason: 'Perfil junior, no cumple los 3 años de experiencia requeridos',
      category: 'no-match',
      avatarColor: '#9CA3AF',
      note: '',
      status: 'active',
      interviewDate: '',
      expanded: false
    }
  ];

  constructor(
    private router: Router,
    private toastCtrl: ToastController,
    private primeng: PrimeNG,
    public planService: PlanService
  ) {
    this.primeng.setTranslation({
      monthNames: ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
      monthNamesShort: ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],
      dayNames: ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],
      dayNamesShort: ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],
      dayNamesMin: ['D','L','M','X','J','V','S'],
      today: 'Hoy',
      clear: 'Limpiar',
      firstDayOfWeek: 1
    });
  }

  get filters(): Array<{ key: string; label: string; icon: string }> {
    const base = [
      { key: 'top',       label: 'Top Match',   icon: 'star' },
      { key: 'potential', label: 'Potenciales',  icon: 'trending-up-outline' },
      { key: 'no-match',  label: 'No Califica',  icon: 'close-circle-outline' }
    ];
    if (this.discardedCount > 0) {
      base.push({ key: 'discarded', label: 'Descartados', icon: 'archive-outline' });
    }
    return base;
  }

  get filteredCandidates(): Candidate[] {
    if (this.activeFilter === 'discarded') {
      return this.candidates.filter(c => c.status === 'discarded');
    }
    return this.candidates.filter(
      c => c.category === this.activeFilter && c.status !== 'discarded'
    );
  }

  get topCount():       number { return this.candidates.filter(c => c.category === 'top'       && c.status !== 'discarded').length; }
  get potentialCount(): number { return this.candidates.filter(c => c.category === 'potential' && c.status !== 'discarded').length; }
  get noMatchCount():   number { return this.candidates.filter(c => c.category === 'no-match'  && c.status !== 'discarded').length; }
  get discardedCount(): number { return this.candidates.filter(c => c.status === 'discarded').length; }

  getFilterCount(key: string): number {
    const map: Record<string, number> = {
      top: this.topCount,
      potential: this.potentialCount,
      'no-match': this.noMatchCount,
      discarded: this.discardedCount
    };
    return map[key] ?? 0;
  }

  getStrokeDashoffset(score: number): number {
    return this.CIRCUMFERENCE * (1 - score / 100);
  }

  getScoreColor(score: number): string {
    if (score >= 85) return '#10B981';
    if (score >= 65) return '#F59E0B';
    return '#EF4444';
  }

  getScoreBg(score: number): string {
    if (score >= 85) return 'rgba(16,185,129,0.08)';
    if (score >= 65) return 'rgba(245,158,11,0.08)';
    return 'rgba(239,68,68,0.08)';
  }

  getCategoryLabel(cat: MatchCategory): string {
    const map: Record<MatchCategory, string> = {
      top: 'Top Match',
      potential: 'Potencial',
      'no-match': 'No Califica'
    };
    return map[cat];
  }

  showScheduleModal = false;
  schedulingCandidate: Candidate | null = null;
  schedulingDate: Date | null = null;
  minDateValue = new Date();

  showSuccessModal = false;
  confirmedCandidate: Candidate | null = null;
  confirmedDate = '';

  showNotesModal = false;
  noteCandidate: Candidate | null = null;
  tempNote = '';

  showRejectModal = false;
  rejectTarget: Candidate | null = null;

  get formattedSelectedDate(): string {
    if (!this.schedulingDate) return '';
    const date = this.schedulingDate.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
    const time = this.schedulingDate.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
    return `${date} · ${time}`;
  }

  async scheduleInterview(c: Candidate) {
    if (!this.planService.hasPlan) {
      await this.showNoPlanToast();
      return;
    }
    this.schedulingCandidate = c;
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(9, 0, 0, 0);
    this.schedulingDate = d;
    this.showScheduleModal = true;
  }

  private async showNoPlanToast() {
    const toast = await this.toastCtrl.create({
      message: 'Activa un plan para agendar entrevistas',
      duration: 3500,
      color: 'warning',
      position: 'bottom',
      icon: 'lock-closed-outline',
      cssClass: 'jl-toast jl-toast-plan',
      buttons: [{ text: 'Ver planes', handler: () => { this.router.navigate(['/tabs/settings']); } }]
    });
    await toast.present();
  }

  closeScheduleModal() {
    this.showScheduleModal = false;
    this.schedulingCandidate = null;
  }

  confirmSchedule() {
    if (!this.schedulingCandidate || !this.schedulingDate) return;
    this.schedulingCandidate.interviewDate = this.schedulingDate.toLocaleDateString('es-MX', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
    this.schedulingCandidate.status = 'scheduled';
    this.confirmedCandidate = this.schedulingCandidate;
    this.confirmedDate = this.formattedSelectedDate;
    this.closeScheduleModal();
    setTimeout(() => { this.showSuccessModal = true; }, 350);
  }

  closeSuccessModal() {
    this.showSuccessModal = false;
    this.confirmedCandidate = null;
    this.confirmedDate = '';
  }

  openNotesModal(c: Candidate) {
    this.noteCandidate = c;
    this.tempNote = c.note;
    this.showNotesModal = true;
  }

  closeNotesModal() {
    this.showNotesModal = false;
    this.noteCandidate = null;
    this.tempNote = '';
  }

  saveNoteFromModal() {
    if (!this.noteCandidate) return;
    this.noteCandidate.note = this.tempNote;
    this.closeNotesModal();
    this.showToast('Nota guardada', 'success', 'checkmark-circle-outline');
  }

  openRejectModal(c: Candidate) {
    this.rejectTarget = c;
    this.showRejectModal = true;
  }

  closeRejectModal() {
    this.showRejectModal = false;
    this.rejectTarget = null;
  }

  confirmReject() {
    if (!this.rejectTarget) return;
    this.rejectTarget.status = 'discarded';
    this.rejectTarget.expanded = false;
    const candidate = this.rejectTarget;
    this.closeRejectModal();
    this.showRejectToast(candidate);
  }

  private async showRejectToast(c: Candidate) {
    const toast = await this.toastCtrl.create({
      message: `${c.name} fue rechazado`,
      duration: 5000,
      color: 'dark',
      position: 'bottom',
      icon: 'close-circle-outline',
      cssClass: 'jl-toast jl-toast-undo',
      buttons: [
        {
          text: 'Recuperar',
          handler: () => {
            this.restoreCandidate(c);
          }
        }
      ]
    });
    await toast.present();
  }

  restoreCandidate(c: Candidate) {
    c.status = 'active';
    if (this.activeFilter === 'discarded' && this.discardedCount === 0) {
      this.activeFilter = 'top';
    }
    this.showToast(`${c.name} recuperado`, 'success', 'refresh-outline');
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
}
