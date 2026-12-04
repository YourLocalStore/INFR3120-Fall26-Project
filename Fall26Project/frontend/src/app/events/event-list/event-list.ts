import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../services/event-service';
import { Event } from '../../models/event';

@Component({
  selector: 'app-event-list',
  imports: [RouterLink],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList implements OnInit {
  private eventService = inject(EventService);

  eventListings = signal<Event[]>([]);

  typeColours: any = {
    'Sports and Recreation': 'success',
    'Business and Careers': 'primary',
    'Conference': 'info',
    'Social': 'warning',
    'Other': 'secondary',
  };

  ngOnInit() {
    this.getEvents();
  }

  getEvents() {
    this.eventService.getEvents().subscribe((data) => {
      this.eventListings.set(data);
    });
  }

  getColour(eventType: string) {
    return this.typeColours[eventType] || 'secondary';
  }

  deleteEvent(id: string) {
    if (confirm('Are you sure you want to delete this event?')) {
      this.eventService.deleteEvent(id).subscribe(() => {
        this.getEvents();
      });
    }
  }
}
