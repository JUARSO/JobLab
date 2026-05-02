import { Injectable } from '@angular/core';

export type PlanId = 'starter' | 'pro' | 'enterprise';

export interface Plan {
  id: PlanId;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  limits: { jobs: number; users: number };
  color: string;
  popular?: boolean;
}

@Injectable({ providedIn: 'root' })
export class PlanService {
  activePlanId: PlanId | null = null;

  readonly plans: Plan[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$199',
      period: '/mes',
      description: 'Ideal para comenzar tu proceso de reclutamiento.',
      features: [
        '2 vacantes activas',
        'Hasta 50 candidatos por vacante',
        'Perfil de empresa básico',
        '2 usuarios de equipo',
      ],
      limits: { jobs: 2, users: 2 },
      color: '#64748b'
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$599',
      period: '/mes',
      description: 'Para equipos que quieren potenciar su reclutamiento con IA.',
      features: [
        '10 vacantes activas',
        'Candidatos ilimitados',
        'Ranking IA y matching automático',
        'Agendar entrevistas',
        '5 usuarios de equipo',
      ],
      limits: { jobs: 10, users: 5 },
      color: '#6C63FF',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Empresa',
      price: '$1,499',
      period: '/mes',
      description: 'Solución completa para empresas con alto volumen de contratación.',
      features: [
        'Vacantes ilimitadas',
        'Candidatos ilimitados',
        'IA avanzada + reportes',
        'Entrevistas ilimitadas',
        'Usuarios ilimitados',
        'Soporte dedicado 24/7',
      ],
      limits: { jobs: Infinity, users: Infinity },
      color: '#00D4AA'
    }
  ];

  get hasPlan(): boolean {
    return this.activePlanId !== null;
  }

  get activePlan(): Plan | null {
    return this.plans.find(p => p.id === this.activePlanId) ?? null;
  }

  activate(id: PlanId) {
    this.activePlanId = id;
  }

  cancel() {
    this.activePlanId = null;
  }

  canScheduleInterview(): boolean {
    return this.activePlanId === 'pro' || this.activePlanId === 'enterprise';
  }
}
