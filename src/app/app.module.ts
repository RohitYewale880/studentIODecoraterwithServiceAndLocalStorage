import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StudentDashboardCompComponent } from './Shaired/Component/student-dashboard-comp/student-dashboard-comp.component';
import { StudentFormCompComponent } from './Shaired/Component/student-form-comp/student-form-comp.component';
import { StudentTableCompComponent } from './Shaired/Component/student-table-comp/student-table-comp.component';
import { MatetialModuleModule } from './Shaired/Module/matetial-module/matetial-module.module';
import { MatdilogboxComponent } from './Shaired/Component/matdilogbox/matdilogbox.component';
import { CricketerDashboardCompComponent } from './Shaired/Component/cricketer-dashboard-comp/cricketer-dashboard-comp.component';
import { CricketerFormCompComponent } from './Shaired/Component/cricketer-form-comp/cricketer-form-comp.component';
import { CricketerInfoCompComponent } from './Shaired/Component/cricketer-info-comp/cricketer-info-comp.component';

@NgModule({
  declarations: [
    AppComponent,
    StudentDashboardCompComponent,
    StudentFormCompComponent,
    StudentTableCompComponent,
    MatdilogboxComponent,
    CricketerDashboardCompComponent,
    CricketerFormCompComponent,
    CricketerInfoCompComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatetialModuleModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
