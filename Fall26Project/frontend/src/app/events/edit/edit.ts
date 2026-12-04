import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EventService } from '../../services/event-service';
import { Event } from '../../models/event';

@Component({
  selector: 'app-edit',
  imports: [FormsModule, RouterLink],
  templateUrl: './edit.html',
})
export class Edit implements OnInit {
  private eventService = inject(EventService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  eventID = '';
  eventToEdit = signal<Event | null>(null);

  ngOnInit() {
    // equivalent to req.params.id in express
    this.eventID = this.route.snapshot.params['id'];
    this.eventService.getEvent(this.eventID).subscribe((data) => {
      this.eventToEdit.set(data);
    });
  }

  updateEvent(event: Event) {
    // equivalent to res.redirect in express
    this.eventService.updateEvent(this.eventID, event).subscribe(() => {
      this.router.navigate(['/events']);
    });
  }
}
