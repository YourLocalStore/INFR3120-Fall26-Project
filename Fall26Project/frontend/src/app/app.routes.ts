import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { EventList } from './events/event-list/event-list';
import { Add } from './events/add/add';
import { Edit } from './events/edit/edit';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';

export const routes: Routes = [
  { path: '', component: Home, title: 'Campus Event System' },
  { path: 'events', component: EventList, title: 'Event List' },
  { path: 'events/addevent', component: Add, title: 'Add an Event' },
  { path: 'events/edit/:id', component: Edit, title: 'Edit an Event' },
  { path: 'auth/login', component: Login, title: 'Login' },
  { path: 'auth/register', component: Register, title: 'Register' },
];
