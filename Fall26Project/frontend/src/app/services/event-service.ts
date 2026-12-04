import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Event } from '../models/event';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private http = inject(HttpClient);
  private apiUrl = 'https://infr3120-campus-events.onrender.com';

  getEvents() {
    return this.http.get<Event[]>(this.apiUrl + '/events');
  }

  addEvent(event: Event) {
    return this.http.post(this.apiUrl + '/events/addevent', {
      eName: event.eventName,
      eType: event.eventType,
      eStartDate: event.eventStart,
      eEndDate: event.eventEnd,
      eDescription: event.eventDescription,
    });
  }

  updateEvent(id: string, event: Event) {
    return this.http.post(this.apiUrl + '/events/edit/' + id, {
      eName: event.eventName,
      eType: event.eventType,
      eStartDate: event.eventStart,
      eEndDate: event.eventEnd,
      eDescription: event.eventDescription,
    });
  }

  deleteEvent(id: string) {
    return this.http.get(this.apiUrl + '/events/delete/' + id);
  }
}
