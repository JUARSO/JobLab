import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'profile',
        loadChildren: () =>
          import('../company-onboarding/company-onboarding.module').then(
            m => m.CompanyOnboardingPageModule
          )
      },
      {
        path: 'jobs',
        loadChildren: () =>
          import('../job-listings/job-listings.module').then(
            m => m.JobListingsPageModule
          )
      },
      {
        path: 'candidates',
        loadChildren: () =>
          import('../candidate-ranking/candidate-ranking.module').then(
            m => m.CandidateRankingPageModule
          )
      },
      {
        path: 'team',
        loadComponent: () =>
          import('../team/team.page').then(
            m => m.TeamPage
          )
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('../settings/settings.page').then(
            m => m.SettingsPage
          )
      },
      {
        path: '',
        redirectTo: '/tabs/jobs',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TabsPageRoutingModule {}
