import { BookOpen, Bell } from 'lucide-react';

export default function HeroCard() {
  const handleAdmission = () => {
    const el = document.querySelector('#courses');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="admission" className="bg-card rounded-xl card-shadow overflow-hidden">
      {/* Banner Image */}
      <div className="relative h-44 sm:h-56 overflow-hidden">
        <img
          src="/assets/generated/college-banner.dim_1100x300.png"
          alt="Netaji Mahavidyalaya Campus"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-primary/20" />
        <div className="absolute inset-0 flex items-end p-5 sm:p-7">
          <div>
            <p className="text-primary-foreground/80 text-xs font-semibold uppercase tracking-widest mb-1">
              Official Departmental Page
            </p>
            <h2 className="text-white text-2xl sm:text-3xl font-bold font-serif leading-tight drop-shadow">
              Bachelor of Business Administration (BBA)
            </h2>
          </div>
        </div>
      </div>

      {/* Content Row */}
      <div className="flex flex-col sm:flex-row gap-4 p-5 sm:p-6">
        {/* Left: Welcome */}
        <div className="flex-1">
          <p className="text-muted-foreground text-sm leading-relaxed">
            Welcome to the official departmental page of{' '}
            <strong className="text-foreground">NETAJI MAHAVIDYALAYA</strong>. Our department
            is committed to academic excellence, research innovation, and holistic student
            development. Explore faculty, courses, events, and more.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={handleAdmission}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
            >
              <BookOpen size={15} />
              Admission Info
            </button>
            <button
              onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-accent transition-colors"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Right: Important Notice */}
        <div className="sm:w-72 flex-shrink-0">
          <div className="rounded-xl bg-secondary border border-border p-4 h-full">
            <div className="flex items-center gap-2 mb-2">
              <Bell size={15} className="text-primary" />
              <h3 className="text-sm font-bold text-foreground font-serif">Important Notice</h3>
            </div>
            <ul className="space-y-2">
              <li className="text-xs text-muted-foreground border-b border-border pb-2">
                📋 <span className="font-medium text-foreground">Admission 2026–27</span> — Applications open. Last date: March 31, 2026.
              </li>
              <li className="text-xs text-muted-foreground border-b border-border pb-2">
                📄 <span className="font-medium text-foreground">Semester Timetable</span> — Even semester schedule now available.
              </li>
              <li className="text-xs text-muted-foreground">
                🎓 <span className="font-medium text-foreground">Examination Notice</span> — Internal assessment dates announced.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
