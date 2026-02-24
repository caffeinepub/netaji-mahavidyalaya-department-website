import { Clock, Users, BookOpen } from 'lucide-react';

interface Course {
  name: string;
  duration: string;
  intake: string;
  description: string;
  badge: string;
}

const courses: Course[] = [
  {
    name: 'Bachelor of Business Administration (BBA)',
    duration: '3 Years',
    intake: '60 Seats',
    description: 'Comprehensive undergraduate programme covering management principles, marketing, finance, human resources, and entrepreneurship.',
    badge: 'UG Honours',
  },
  {
    name: 'BBA (General)',
    duration: '3 Years',
    intake: '40 Seats',
    description: 'General degree programme with a broad foundation in business administration, economics, and applied management.',
    badge: 'UG General',
  },
  {
    name: 'B.A. / B.Com (with Business Application)',
    duration: '3 Years',
    intake: '50 Seats',
    description: 'Interdisciplinary programme combining arts or commerce with practical business administration and management skills.',
    badge: 'UG Elective',
  },
];

export default function CoursesSection() {
  return (
    <section id="courses" className="bg-card rounded-xl card-shadow p-5 sm:p-6 mt-5">
      <h3 className="text-lg font-bold text-foreground font-serif mb-4">Courses Offered</h3>
      <div className="flex flex-col gap-3">
        {courses.map((course) => (
          <div
            key={course.name}
            className="p-4 rounded-xl border border-border bg-secondary/40 hover:border-primary/30 hover:bg-secondary/70 transition-colors"
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="text-sm font-bold text-foreground">{course.name}</h4>
              <span className="flex-shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                {course.badge}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-2 leading-relaxed">{course.description}</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock size={12} className="text-primary" />
                {course.duration}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users size={12} className="text-primary" />
                {course.intake}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <BookOpen size={12} className="text-primary" />
                Semester System
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
