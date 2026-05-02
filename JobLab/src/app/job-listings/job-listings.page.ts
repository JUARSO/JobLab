import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { PlanService } from '../services/plan.service';

export interface Job {
  id: number;
  title: string;
  department: string;
  type: 'Remoto' | 'Híbrido' | 'Presencial';
  location: string;
  experience: string;
  description: string;
  applicants: number;
  newApplicants: number;
  smartMatch: number;
  status: 'active' | 'paused' | 'closed';
  posted: string;
  accentColor: string;
  keywords: string[];
  visible: boolean;
}

@Component({
  selector: 'app-job-listings',
  templateUrl: './job-listings.page.html',
  styleUrls: ['./job-listings.page.scss'],
  standalone: false
})
export class JobListingsPage {
  constructor(
    private router: Router,
    private toastCtrl: ToastController,
    public planService: PlanService
  ) {}

  searchQuery = '';

  jobs: Job[] = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      department: 'Ingeniería',
      type: 'Remoto',
      location: 'México',
      experience: '3–5 años',
      applicants: 24,
      newApplicants: 3,
      smartMatch: 95,
      status: 'active',
      posted: 'hace 2 días',
      accentColor: '#6C63FF',
      keywords: ['React', 'TypeScript', 'Next.js', 'Testing', 'CSS'],
      visible: true,
      description: 'Buscamos un Senior Frontend Developer con sólida experiencia en React y TypeScript para liderar el desarrollo de nuevas funcionalidades en nuestra plataforma. Serás responsable de la arquitectura frontend, revisión de código y mentoría del equipo junior.'
    },
    {
      id: 2,
      title: 'Product Manager',
      department: 'Producto',
      type: 'Híbrido',
      location: 'Ciudad de México',
      experience: '5+ años',
      applicants: 18,
      newApplicants: 1,
      smartMatch: 88,
      status: 'active',
      posted: 'hace 5 días',
      accentColor: '#00D4AA',
      keywords: ['Product Strategy', 'Roadmap', 'Agile', 'Scrum', 'Analytics'],
      visible: true,
      description: 'Buscamos un Product Manager con visión estratégica para definir el roadmap de producto, coordinar con equipos de ingeniería y diseño, y tomar decisiones basadas en datos para maximizar el impacto en el usuario.'
    },
    {
      id: 3,
      title: 'UX/UI Designer',
      department: 'Diseño',
      type: 'Presencial',
      location: 'Monterrey, NL',
      experience: '2–4 años',
      applicants: 31,
      newApplicants: 7,
      smartMatch: 92,
      status: 'active',
      posted: 'hace 1 semana',
      accentColor: '#FF6B9D',
      keywords: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems', 'UX Research'],
      visible: true,
      description: 'Diseñador UX/UI con experiencia en sistemas de diseño y research de usuarios. Colaborarás estrechamente con el equipo de producto para crear experiencias intuitivas y visualmente atractivas en web y móvil.'
    },
    {
      id: 4,
      title: 'Backend Engineer (Node.js)',
      department: 'Ingeniería',
      type: 'Remoto',
      location: 'LATAM',
      experience: '4–6 años',
      applicants: 12,
      newApplicants: 0,
      smartMatch: 81,
      status: 'paused',
      posted: 'hace 2 semanas',
      accentColor: '#FF8C42',
      keywords: ['Node.js', 'Express', 'PostgreSQL', 'REST APIs', 'Docker'],
      visible: false,
      description: 'Ingeniero backend con experiencia en Node.js y bases de datos relacionales. Diseñarás y mantendrás APIs RESTful de alto rendimiento, integrarás servicios externos y asegurarás la escalabilidad de la arquitectura.'
    }
  ];

  // ── Create Modal ────────────────────────────────────────────
  showCreateModal = false;

  readonly accentColors = [
    '#6C63FF', '#00D4AA', '#FF6B9D', '#FF8C42', '#3B82F6', '#EF4444'
  ];

  newJob = {
    title: '',
    department: '',
    type: 'Remoto' as Job['type'],
    location: '',
    experience: '',
    description: '',
    accentColor: '#6C63FF',
    keywords: [] as string[]
  };

  keywordInput = '';

  get canCreate(): boolean {
    return !!(this.newJob.title.trim() && this.newJob.department.trim() && this.newJob.location.trim());
  }

  async openCreateModal() {
    if (!this.planService.hasPlan) {
      await this.showNoPlanToast();
      return;
    }
    this.newJob = { title: '', department: '', type: 'Remoto', location: '', experience: '', description: '', accentColor: '#6C63FF', keywords: [] };
    this.keywordInput = '';
    this.showCreateModal = true;
  }

  private async showNoPlanToast() {
    const toast = await this.toastCtrl.create({
      message: 'Activa un plan para crear vacantes',
      duration: 3500,
      color: 'warning',
      position: 'bottom',
      icon: 'lock-closed-outline',
      cssClass: 'jl-toast jl-toast-plan',
      buttons: [{ text: 'Ver planes', handler: () => { this.router.navigate(['/tabs/settings']); } }]
    });
    await toast.present();
  }

  addKeyword(event: KeyboardEvent) {
    if (event.key !== 'Enter' && event.key !== ',') return;
    event.preventDefault();
    const word = this.keywordInput.trim().replace(/,$/, '');
    if (word && !this.newJob.keywords.includes(word)) {
      this.newJob.keywords.push(word);
    }
    this.keywordInput = '';
  }

  removeKeyword(index: number) {
    this.newJob.keywords.splice(index, 1);
  }

  closeCreateModal() {
    this.showCreateModal = false;
  }

  createJob() {
    if (!this.canCreate) return;
    const job: Job = {
      id: Date.now(),
      title: this.newJob.title.trim(),
      department: this.newJob.department.trim(),
      type: this.newJob.type,
      location: this.newJob.location.trim(),
      experience: this.newJob.experience.trim() || 'Sin especificar',
      description: this.newJob.description.trim(),
      applicants: 0,
      newApplicants: 0,
      smartMatch: 0,
      status: 'active',
      posted: 'Hoy',
      accentColor: this.newJob.accentColor,
      keywords: [...this.newJob.keywords],
      visible: true
    };
    this.jobs.unshift(job);
    this.closeCreateModal();
    this.showToast('Vacante creada exitosamente', 'checkmark-circle-outline');
  }

  private async showToast(message: string, icon: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2500,
      color: 'success',
      position: 'bottom',
      icon,
      cssClass: 'jl-toast'
    });
    await toast.present();
  }

  // ── Existing methods ────────────────────────────────────────
  get filteredJobs(): Job[] {
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return this.jobs;
    return this.jobs.filter(j =>
      j.title.toLowerCase().includes(q) ||
      j.department.toLowerCase().includes(q) ||
      j.location.toLowerCase().includes(q)
    );
  }

  get activeCount(): number { return this.jobs.filter(j => j.status === 'active').length; }
  get totalApplicants(): number { return this.jobs.reduce((s, j) => s + j.applicants, 0); }
  get newToday(): number { return this.jobs.reduce((s, j) => s + j.newApplicants, 0); }

  getMatchLabel(score: number): string {
    if (score >= 85) return 'Top Match';
    if (score >= 65) return 'Potencial';
    return 'Bajo';
  }

  getMatchClass(score: number): string {
    if (score >= 85) return 'badge-success';
    if (score >= 65) return 'badge-warning';
    return 'badge-danger';
  }

  getTypeClass(type: string): string {
    const map: Record<string, string> = {
      Remoto: 'type-remote',
      Híbrido: 'type-hybrid',
      Presencial: 'type-onsite'
    };
    return map[type] ?? '';
  }

  toggleVisibility(job: Job) {
    job.visible = !job.visible;
  }

  viewCandidates(job: Job) {
    this.router.navigate(['/tabs/candidates']);
  }

  handleRefresh(event: any) {
    setTimeout(() => event.target.complete(), 1200);
  }
}
