import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CandidateRankingPage } from './candidate-ranking.page';

const routes: Routes = [{ path: '', component: CandidateRankingPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CandidateRankingPageRoutingModule {}
