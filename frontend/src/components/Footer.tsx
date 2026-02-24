import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'netaji-mahavidyalaya');

  return (
    <footer className="mt-8 pb-6 text-center">
      <div className="border-t border-border pt-6">
        <p className="text-xs text-muted-foreground">
          © {year} <span className="font-semibold text-foreground">NETAJI MAHAVIDYALAYA</span> — All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Built with{' '}
          <Heart size={11} className="inline text-primary fill-primary" />{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
