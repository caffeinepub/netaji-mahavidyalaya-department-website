import { Award, Briefcase, Users } from 'lucide-react';

const highlights = [
  { icon: Award, label: 'Est. 1948', desc: 'Over 75 years of academic excellence' },
  { icon: Briefcase, label: 'Industry Links', desc: 'Strong ties with business & industry' },
  { icon: Users, label: '500+ Alumni', desc: 'Placed in top companies & institutions' },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-card rounded-xl card-shadow p-5 sm:p-6 mt-5">
      <h3 className="text-lg font-bold text-foreground font-serif mb-3">About the Department</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
        The Bachelor of Business Administration (BBA) department at Netaji Mahavidyalaya was
        established in 1948 with a vision to provide quality education in business management and
        administration. Over the decades, the department has grown into a centre of academic
        excellence, nurturing students with strong theoretical foundations and practical skills.
      </p>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">
        Our curriculum is regularly updated to align with industry standards and emerging business
        practices. The department houses well-equipped seminar halls, a dedicated business lab, and
        a digital library. Research areas include Marketing Management, Financial Management, Human
        Resource Management, and Entrepreneurship. Notable alumni hold positions in leading
        corporations, research institutions, and government organisations across India and abroad.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {highlights.map(({ icon: Icon, label, desc }) => (
          <div key={label} className="flex items-start gap-3 p-3 rounded-lg bg-secondary border border-border">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon size={16} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
