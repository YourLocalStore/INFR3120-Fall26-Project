import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Event } from '../models/event';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/';

  getEvents() {
    return this.http.get<Event[]>(this.apiUrl + '/events');
  }

  getEvent(id: string) {
    return this.http.get<Event>(this.apiUrl + '/events/' + id);
  }

  addEvent(event: Event) {
    return this.http.post(this.apiUrl, event);
  }

  updateEvent(id: string, event: Event) {
    return this.http.put(this.apiUrl + '/events/' + id, event);
  }

  deleteEvent(id: string) {
    return this.http.delete(this.apiUrl + '/events/' + id);
  }
}
