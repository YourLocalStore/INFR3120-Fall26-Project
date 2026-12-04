import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { EventList } from './events/event-list/event-list';
import { Add } from './events/add/add';
import { Edit } from './events/edit/edit';

export const routes: Routes = [
  { path: '', component: Home, title: 'Campus Event System' },
  { path: 'events', component: EventList, title: 'Event List' },
  { path: 'events/addevent', component: Add, title: 'Add an Event' },
  { path: 'events/edit/:id', component: Edit, title: 'Edit an Event' },
];
