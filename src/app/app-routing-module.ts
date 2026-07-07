import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InlineComponent } from './components/inline/inline';  // <- بدون .component

const routes: Routes = [
  { path: 'open-graph', component: InlineComponent },
  { path: '', redirectTo: '/', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }