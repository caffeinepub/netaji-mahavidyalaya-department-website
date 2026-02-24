import { FileText, BookOpen, ClipboardList, BookMarked, ChevronRight } from 'lucide-react';

const links = [
  { icon: FileText, label: 'Admission & Eligibility' },
  { icon: BookOpen, label: 'Curriculum & Syllabus' },
  { icon: ClipboardList, label: 'Examination Schedule' },
  { icon: BookMarked, label: 'Student Handbook' },
];

export default function QuickLinksCard() {
  return (
    <div className="bg-card rounded-xl card-shadow p-5">
      <h4 className="text-base font-bold text-foreground font-serif mb-3">Quick Links</h4>
      <ul className="space-y-1">
        {links.map(({ icon: Icon, label }) => (
          <li key={label}>
            <button className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors group">
              <div className="flex items-center gap-2.5">
                <Icon size={15} className="text-primary flex-shrink-0" />
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {label}
                </span>
              </div>
              <ChevronRight size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
