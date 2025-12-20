import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ContactUs } from './pages/contact-us/contact-us';
import { UserPanelDashboard } from './pages/userpanel/user-panel-dashboard/user-panel-dashboard';
import { authGuard } from './guards/auth/auth-guard';
import { UserPanelHome } from './pages/userpanel/user-panel-home/user-panel-home';
import { UserPanelChangePassword } from './pages/userpanel/user-panel-change-password/user-panel-change-password';
import { AboutUs } from './pages/about-us/about-us';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'register', component: Register },
    { path: 'login', component: Login },
    { path: 'contact-us', component: ContactUs },
    { path: 'about-us', component: AboutUs },
    { path: 'userpanel', component: UserPanelHome, canActivate: [authGuard], children:[
        { path: 'dashboard', component: UserPanelDashboard, canActivate: [authGuard] },
        { path: 'change-password', component: UserPanelChangePassword, canActivate: [authGuard] },
    ] },

];
