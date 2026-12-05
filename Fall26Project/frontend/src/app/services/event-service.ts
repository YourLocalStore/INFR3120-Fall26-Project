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
    return this.http.get<Event[]>(
      this.apiUrl + 'events', 
      {
        headers: {
          /* 
            This accept header expects the HTTP response to be in JSON format.
            application/json is a media type similar to text/plain that indicates the data format.
            https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept 
          */
          'Accept': 'application/json'
        }
      }
    );
  }

  getEvent(id: string) {
    return this.http.get<Event>(this.apiUrl + 'events/edit/' + id);
  }

  addEvent(event: Event) {
    return this.http.post(
      this.apiUrl + 'events/addevent', event, 
      {
        headers: {
          'Accept': 'application/json'
        }
      }
    );
  }

  updateEvent(id: string, event: Event) {
    return this.http.put(
      this.apiUrl + 'events/edit/' + id, event, 
      {
        headers: {
          'Accept': 'application/json'
        }
      }
    );
  }

  deleteEvent(id: string) {
    return this.http.delete(this.apiUrl + '/events/' + id);
  }
}
