import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EventService } from '../../services/event-service';
import { Event } from '../../models/event';

@Component({
  selector: 'app-add',
  imports: [FormsModule, RouterLink],
  templateUrl: './add.html',
})
export class Add {
  private eventService = inject(EventService);
  private router = inject(Router);

  event: Event = {
    eventName: '',
    eventType: 'Sports and Recreation',
    eventStart: '',
    eventEnd: '',
    eventDescription: '',
  };

  addEvent() {
    this.eventService.addEvent(this.event).subscribe(() => {
      this.router.navigate(['/events']);
    });
  }
}
