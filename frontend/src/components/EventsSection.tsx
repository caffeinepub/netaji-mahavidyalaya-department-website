import { Calendar, MapPin, ArrowRight } from 'lucide-react';

interface Event {
  title: string;
  date: string;
  venue: string;
  action: string;
  type: 'seminar' | 'cultural' | 'exam' | 'workshop';
}

const events: Event[] = [
  {
    title: 'Seminar on AI Ethics',
    date: 'Mar 15, 2026',
    venue: 'Auditorium',
    action: 'Details',
    type: 'seminar',
  },
  {
    title: 'Annual Cultural Fest',
    date: 'Apr 22–23, 2026',
    venue: 'College Ground',
    action: 'Register',
    type: 'cultural',
  },
  {
    title: 'Internal Assessment — Semester IV',
    date: 'Mar 28–30, 2026',
    venue: 'Examination Hall',
    action: 'Schedule',
    type: 'exam',
  },
  {
    title: 'Python & Data Science Workshop',
    date: 'Apr 5, 2026',
    venue: 'CS Lab 1',
    action: 'Register',
    type: 'workshop',
  },
];

const typeBadge: Record<Event['type'], string> = {
  seminar: 'bg-chart-2/15 text-chart-2',
  cultural: 'bg-chart-4/15 text-chart-4',
  exam: 'bg-destructive/10 text-destructive',
  workshop: 'bg-primary/10 text-primary',
};

const typeLabel: Record<Event['type'], string> = {
  seminar: 'Seminar',
  cultural: 'Cultural',
  exam: 'Exam',
  workshop: 'Workshop',
};

export default function EventsSection() {
  return (
    <section id="events" className="bg-card rounded-xl card-shadow p-5 sm:p-6 mt-5">
      <h3 className="text-lg font-bold text-foreground font-serif mb-4">Upcoming Events</h3>
      <div className="flex flex-col divide-y divide-border">
        {events.map((event) => (
          <div key={event.title} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <div className="flex items-start gap-3 min-w-0">
              <span className={`flex-shrink-0 mt-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${typeBadge[event.type]}`}>
                {typeLabel[event.type]}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{event.title}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar size={11} />
                    {event.date}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin size={11} />
                    {event.venue}
                  </span>
                </div>
              </div>
            </div>
            <button className="flex-shrink-0 flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
              {event.action}
              <ArrowRight size={12} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
