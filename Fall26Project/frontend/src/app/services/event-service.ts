import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Event } from '../models/event';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private http = inject(HttpClient);
  private apiUrl = 'https://infr3120-campus-frontend.onrender.com';

  getEvents() {
    return this.http.get<Event[]>(this.apiUrl + '/events', 
      {
        /* 
          This accept header expects the HTTP response to be in JSON format.
          application/json is a media type similar to text/plain that indicates the data format.
          https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept 
        */
        headers: {
          'Accept': 'application/json'
        },

        /*
          This needs to be sent so that Passport can initialize the session; 
          the session cookies are on different domains
        */
        withCredentials: true
      }
    );
  }

  addEvent(event: Event) {
    return this.http.post(this.apiUrl + '/events/addevent', {
      eName: event.eventName,
      eType: event.eventType,
      eStartDate: event.eventStart,
      eEndDate: event.eventEnd,
      eDescription: event.eventDescription,
    }, {
      withCredentials: true 
    });
  }

  updateEvent(id: string, event: Event) {
    return this.http.post(this.apiUrl + '/events/edit/' + id, {
      eName: event.eventName,
      eType: event.eventType,
      eStartDate: event.eventStart,
      eEndDate: event.eventEnd,
      eDescription: event.eventDescription,
    }, {
      withCredentials: true 
    });
  }

  deleteEvent(id: string) {
    return this.http.get(this.apiUrl + '/events/delete/' + id, {
      withCredentials: true 
    });
  }
}
