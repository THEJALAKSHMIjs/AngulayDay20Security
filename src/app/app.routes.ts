import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HtmlRenderComponent } from './pages/html-render/html-render.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AuthGuard } from './services/auth.guard.service';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'html', component: HtmlRenderComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] } 
];
