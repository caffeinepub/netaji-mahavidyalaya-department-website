import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactInfoCard() {
  return (
    <div className="bg-card rounded-xl card-shadow p-5 mt-4">
      <h4 className="text-base font-bold text-foreground font-serif mb-3">Contact</h4>
      <div className="space-y-3">
        <div className="flex items-start gap-2.5">
          <MapPin size={15} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground">Department Office</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              NETAJI MAHAVIDYALAYA<br />
              College Campus, Arambagh<br />
              Hooghly, West Bengal — 712601
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Phone size={15} className="text-primary flex-shrink-0" />
          <a href="tel:+91XXXXXXXXXX" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            +91-XXXXXXXXXX
          </a>
        </div>
        <div className="flex items-center gap-2.5">
          <Mail size={15} className="text-primary flex-shrink-0" />
          <a href="mailto:dept@example.edu" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            dept@example.edu
          </a>
        </div>
      </div>
    </div>
  );
}
