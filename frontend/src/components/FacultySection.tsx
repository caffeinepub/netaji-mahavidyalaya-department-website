interface FacultyMember {
  initials: string;
  name: string;
  role: string;
  email: string;
  specialization: string;
}

const faculty: FacultyMember[] = [
  {
    initials: 'AS',
    name: 'Dr. Arnab Samanta',
    role: 'Head of Department',
    email: 'p.samanta@example.edu',
    specialization: 'Artificial Intelligence',
  },
  {
    initials: 'BG',
    name: 'Dr. Biswanath Garai',
    role: 'Professor',
    email: 'r.khatun@example.edu',
    specialization: 'Data Structures & Algorithms',
  },
  {
    initials: 'IR',
    name: 'Istu Roy',
    role: 'Associate Professor',
    email: 'a.bose@example.edu',
    specialization: 'Database Management',
  },
  {
    initials: 'AR',
    name: 'Aditi Roy',
    role: 'Professor',
    email: 's.mondal@example.edu',
    specialization: 'Web Technologies',
  },
];

const avatarColors = [
  'bg-primary/15 text-primary',
  'bg-chart-2/20 text-chart-2',
  'bg-chart-4/20 text-chart-4',
  'bg-chart-5/20 text-chart-5',
];

export default function FacultySection() {
  return (
    <section id="faculty" className="bg-card rounded-xl card-shadow p-5 sm:p-6 mt-5">
      <h3 className="text-lg font-bold text-foreground font-serif mb-4">Faculty &amp; Staff</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {faculty.map((member, idx) => (
          <div key={member.email} className="flex items-start gap-3 p-3 rounded-xl border border-border hover:border-primary/30 hover:bg-secondary/50 transition-colors">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${avatarColors[idx % avatarColors.length]}`}>
              {member.initials}
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-foreground truncate">{member.name}</h4>
              <p className="text-xs text-primary font-medium">{member.role}</p>
              <p className="text-xs text-muted-foreground">{member.specialization}</p>
              <a
                href={`mailto:${member.email}`}
                className="text-xs text-muted-foreground hover:text-primary transition-colors truncate block"
              >
                {member.email}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
