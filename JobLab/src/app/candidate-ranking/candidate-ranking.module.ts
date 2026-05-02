import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { DatePicker } from 'primeng/datepicker';
import { CandidateRankingPage } from './candidate-ranking.page';
import { CandidateRankingPageRoutingModule } from './candidate-ranking-routing.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DatePicker,
    CandidateRankingPageRoutingModule
  ],
  declarations: [CandidateRankingPage]
})
export class CandidateRankingPageModule {}
