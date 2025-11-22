import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Register } from './components/register/register';
import { Login } from './pages/login/login';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'register', component: Register },
    { path: 'login', component: Login },
];
