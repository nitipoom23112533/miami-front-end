import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProjectListComponent } from './project-list/project-list.component';
import { SummaryMiamiComponent } from './summary-miami/summary-miami.component';
import { SelectMemberComponent } from './select-member/select-member.component';
import { MembersComponent } from './members/members.component';
import { authGuard } from './auth.guard';
import { MeetingComponent } from './meeting/meeting.component';
import { InviteMeetingComponent } from './invite-meeting/invite-meeting.component';
import { EditInviteMeetingComponent } from './invite-meeting/edit-invite-meeting/edit-invite-meeting.component';
import { CancelInviteMeetingComponent } from './invite-meeting/cancel-invite-meeting/cancel-invite-meeting.component';
import { PilotQuestionnaireComponent } from './pilot-questionnaire/pilot-questionnaire.component';
import { InformPqComponent } from './pilot-questionnaire/inform-pq/inform-pq.component';
import { EditPqComponent } from './pilot-questionnaire/edit-pq/edit-pq.component';
import { EditDetailComponent } from './pilot-questionnaire/edit-pq/edit-detail/edit-detail.component';
import { EditQuestionComponent } from './pilot-questionnaire/edit-pq/edit-question/edit-question.component';
import { CancelPqComponent } from './pilot-questionnaire/cancel-pq/cancel-pq.component';
import { QuestionnaireSignOffComponent } from './questionnaire-sign-off/questionnaire-sign-off.component';
import { CreateQsoComponent } from './questionnaire-sign-off/create-qso/create-qso.component';
import { EditQsoComponent } from './questionnaire-sign-off/edit-qso/edit-qso.component';
import { OperationTrainingComponent } from './operation-training/operation-training.component';
import { InviteOtComponent } from './operation-training/invite-ot/invite-ot.component';
import { EditOtComponent } from './operation-training/edit-ot/edit-ot.component';
import { EditDetailOtComponent } from './operation-training/edit-ot/edit-detail-ot/edit-detail-ot.component';
import { EditQuestionOtComponent } from './operation-training/edit-ot/edit-question-ot/edit-question-ot.component';
import { CancelOtComponent } from './operation-training/cancel-ot/cancel-ot.component';
import { RevisedQuestionnaireComponent } from './revised-questionnaire/revised-questionnaire.component';
import { CreateRqComponent } from './revised-questionnaire/create-rq/create-rq.component';
import { DataCollectionStartComponent } from './data-collection/data-collection-start/data-collection-start.component';
import { DataCollectionCompletedComponent } from './data-collection/data-collection-completed/data-collection-completed.component';
import { EditQsoInsertComponent } from './questionnaire-sign-off/edit-qso/edit-qso-insert/edit-qso-insert.component';
import { EditQsoSelectComponent } from './questionnaire-sign-off/edit-qso/edit-qso-select/edit-qso-select.component';
import { QaqcTrainingComponent } from './qaqc-training/qaqc-training.component';
import { CreateQaqcComponent } from './qaqc-training/create-qaqc/create-qaqc.component';
import { EditQaqcComponent } from './qaqc-training/edit-qaqc/edit-qaqc.component';
import { EditQaqcDetailComponent } from './qaqc-training/edit-qaqc/edit-qaqc-detail/edit-qaqc-detail.component';
import { EditQaqcQuestionComponent } from './qaqc-training/edit-qaqc/edit-qaqc-question/edit-qaqc-question.component';
import { CancelQaqcComponent } from './qaqc-training/cancel-qaqc/cancel-qaqc.component';
import { QaqcStartComponent } from './qaqc-collection/qaqc-start/qaqc-start.component';
import { QaqcCompletedComponent } from './qaqc-collection/qaqc-completed/qaqc-completed.component';
import { DeTrainingComponent } from './de-training/de-training.component';
import { CreateDeComponent } from './de-training/create-de/create-de.component';
import { EditDeComponent } from './de-training/edit-de/edit-de.component';
import { CancelDeComponent } from './de-training/cancel-de/cancel-de.component';
import { EditDeDetailComponent } from './de-training/edit-de/edit-de-detail/edit-de-detail.component';
import { EditDeQuestionComponent } from './de-training/edit-de/edit-de-question/edit-de-question.component';
import { DeCollectionStartComponent } from './de-collection/de-collection-start/de-collection-start.component';
import { DeCollectionCompletedComponent } from './de-collection/de-collection-completed/de-collection-completed.component';
import { DaCollectionStartComponent } from './da-collection/da-collection-start/da-collection-start.component';
import { DaCollectionCompletedComponent } from './da-collection/da-collection-completed/da-collection-completed.component';
import { ReportSubmissionComponent } from './report-submission/report-submission.component';
import { ProjectCloseComponent } from './project-close/project-close.component';
import { ProjectReviewComponent } from './project-review/project-review.component';
import { ProjectReviewCreateComponent } from './project-review/project-review-create/project-review-create.component';
import { ProjectReviewEditComponent } from './project-review/project-review-edit/project-review-edit.component';
import { ProjectReviewCancelComponent } from './project-review/project-review-cancel/project-review-cancel.component';



export const routes: Routes = [
    {path: 'login', component: LoginComponent},
    { path: '', pathMatch: 'full', redirectTo: 'login' },
    {
      path: 'dashboard',
      canActivate: [authGuard],
      canActivateChild: [authGuard],
      component: DashboardComponent,
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'projects/status/active' },
          { path: 'projects', pathMatch: 'full', redirectTo: 'projects/status/active' },
          { path: 'projects/status/:status', component: ProjectListComponent },
          //  stage 1 member
          { path: 'projects/:id/summary', component: SummaryMiamiComponent },
          { path: 'projects/:id/summary/members', component: MembersComponent },
          { path: 'projects/:id/summary/members/select-member', component: SelectMemberComponent },
          // stage 2 meeting
          { path: 'projects/:id/summary/meeting', component: MeetingComponent},
          { path: 'projects/:id/summary/meeting/invite', component: InviteMeetingComponent},
          { path: 'projects/:id/summary/meeting/edit', component: EditInviteMeetingComponent},
          { path: 'projects/:id/summary/meeting/cancel', component: CancelInviteMeetingComponent},
          // stage 3 pilot questionnire
          { path: 'projects/:id/summary/pilot-questionnaire', component: PilotQuestionnaireComponent},
          { path: 'projects/:id/summary/pilot-questionnaire/inform', component: InformPqComponent},
          { path: 'projects/:id/summary/pilot-questionnaire/edit', component: EditPqComponent,
            children: [
              {
                path: '',
                redirectTo: 'detail',  //  Redirect มาที่ detail โดย default
                pathMatch: 'full',
              },
              { path: 'detail', component: EditDetailComponent},
              { path: 'question', component: EditQuestionComponent},
            ]
          },
          { path: 'projects/:id/summary/pilot-questionnaire/cancel', component: CancelPqComponent},
          // stage 4 questionnaire sign off
          { path: 'projects/:id/summary/questionnaire-sign-off', component: QuestionnaireSignOffComponent},
          { path: 'projects/:id/summary/questionnaire-sign-off/create', component: CreateQsoComponent},
          { path: 'projects/:id/summary/questionnaire-sign-off/edit', component: EditQsoComponent,
            children: [
              {
                path: '',
                redirectTo: 'edit-qso-select',  //  Redirect มาที่ detail โดย default
                pathMatch: 'full',
              },
              { path: 'edit-qso-select', component: EditQsoSelectComponent},
              { path: 'edit-qso-insert', component: EditQsoInsertComponent},
            ]
          },
          // stage 5 operation training
          { path: 'projects/:id/summary/operation-training', component: OperationTrainingComponent},
          { path: 'projects/:id/summary/operation-training/invite', component: InviteOtComponent},
          { path: 'projects/:id/summary/operation-training/edit', component: EditOtComponent,
            children: [
              {
                path: '',
                redirectTo: 'detail-ot',  //  Redirect มาที่ detail โดย default
                pathMatch: 'full',
              },
              { path: 'detail-ot', component: EditDetailOtComponent},
              { path: 'question-ot', component: EditQuestionOtComponent},
            ]
          },
          { path: 'projects/:id/summary/operation-training/cancel', component: CancelOtComponent},
          // stage 5.1 revise questionnaire
          { path: 'projects/:id/summary/revised-questionnaire', component: RevisedQuestionnaireComponent},
          { path: 'projects/:id/summary/revised-questionnaire/create', component: CreateRqComponent},
          // stage 6 data-collection-start
          { path: 'projects/:id/summary/data-collection-start', component: DataCollectionStartComponent},
          // stage 7 data-collection-completed
          { path: 'projects/:id/summary/data-collection-completed', component: DataCollectionCompletedComponent},
          // stage 8 qa/qc-training
          { path: 'projects/:id/summary/qaqc-training', component: QaqcTrainingComponent},
          { path: 'projects/:id/summary/qaqc-training/create', component: CreateQaqcComponent},
          { path: 'projects/:id/summary/qaqc-training/edit', component: EditQaqcComponent,
            children: [
              {
                path: '',
                redirectTo: 'detail-qaqc',  
                pathMatch: 'full',
              },
              { path: 'detail-qaqc', component: EditQaqcDetailComponent},
              { path: 'question-qaqc', component: EditQaqcQuestionComponent},
            ]
          },
          { path: 'projects/:id/summary/qaqc-training/cancel', component: CancelQaqcComponent},
          // stage 9 qaqc-start
          { path: 'projects/:id/summary/qaqc-start', component: QaqcStartComponent},
          // stage 10 qaqc-completed
          { path: 'projects/:id/summary/qaqc-completed', component: QaqcCompletedComponent},
           // stage 11 de-training
          { path: 'projects/:id/summary/de-training', component: DeTrainingComponent},
          { path: 'projects/:id/summary/de-training/create', component: CreateDeComponent},
          { path: 'projects/:id/summary/de-training/edit', component: EditDeComponent,
            children: [
              {
                path: '',
                redirectTo: 'detail-de',  
                pathMatch: 'full',
              },
              { path: 'detail-de', component: EditDeDetailComponent},
              { path: 'question-de', component: EditDeQuestionComponent},
            ]
          },
          { path: 'projects/:id/summary/de-training/cancel', component: CancelDeComponent},
          // stage 12 de-collection-start
          { path: 'projects/:id/summary/de-start', component: DeCollectionStartComponent},
          // stage 13 de-collection-completed
          { path: 'projects/:id/summary/de-completed', component: DeCollectionCompletedComponent},
          // stage 14 da-collection-start
          { path: 'projects/:id/summary/da-start', component: DaCollectionStartComponent},
          // stage 15 da-collection-completed
          { path: 'projects/:id/summary/da-completed', component: DaCollectionCompletedComponent},
          // stage 16 report submission
          {path: 'projects/:id/summary/report-submission', component: ReportSubmissionComponent},
          // stage 17 project close
          {path: 'projects/:id/summary/project-close', component: ProjectCloseComponent},
          // stage 18 project review
          {path: 'projects/:id/summary/project-review', component: ProjectReviewComponent},
          {path: 'projects/:id/summary/project-review/create', component: ProjectReviewCreateComponent},
          {path: 'projects/:id/summary/project-review/edit', component: ProjectReviewEditComponent},
          {path: 'projects/:id/summary/project-review/cancel', component: ProjectReviewCancelComponent},
        ]
    }

];
