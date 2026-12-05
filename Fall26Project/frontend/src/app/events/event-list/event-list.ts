import { ChangeDetectorRef, Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../services/event-service';
import { Event } from '../../models/event';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-event-list',
  imports: [RouterLink],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList implements OnInit {
  private eventService = inject(EventService);
  private authService = inject(AuthService);
  private changeDetector = inject(ChangeDetectorRef);

  isAuth = false;
  userId = '';
  eventListings = signal<Event[]>([]);

  typeColours: any = {
    'Sports and Recreation': 'success',
    'Business and Careers': 'primary',
    'Conference': 'info',
    'Social': 'warning',
    'Other': 'secondary',
  };

  ngOnInit() {
    this.checkUserAuth();
    this.getEvents();
  }

  checkUserAuth() {
    this.authService.checkPassportAuth().subscribe({
      next: (response) => {
        console.log('User is authenticated:', response);
        this.isAuth = true;
        this.userId = response.user._id;
        console.log(response.user._id)
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Error checking user authentication:', error);
        this.isAuth = false;
        this.changeDetector.detectChanges();
      }
    });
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
