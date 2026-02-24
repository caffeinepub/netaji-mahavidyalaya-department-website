import { useState } from 'react';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { useSendMessage } from '@/hooks/useQueries';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const sendMessage = useSendMessage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await sendMessage.mutateAsync({ name, email, content: message });
      setShowSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setShowSuccess(false), 4000);
    } catch {
      // error handled via mutation state
    }
  };

  return (
    <div id="contact" className="bg-card rounded-xl card-shadow p-5 mt-4">
      <h4 className="text-base font-bold text-foreground font-serif mb-3">Send a Message</h4>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1" htmlFor="cf-name">
            Name
          </label>
          <input
            id="cf-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1" htmlFor="cf-email">
            Email
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1" htmlFor="cf-message">
            Message
          </label>
          <textarea
            id="cf-message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message here..."
            className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
          />
        </div>

        {sendMessage.isError && (
          <p className="text-xs text-destructive">Failed to send message. Please try again.</p>
        )}

        {showSuccess && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
            <CheckCircle size={15} className="text-primary flex-shrink-0" />
            <p className="text-xs font-medium text-primary">
              Thank you — your message has been received!
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={sendMessage.isPending}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 disabled:opacity-60 transition-opacity"
        >
          {sendMessage.isPending ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send size={15} />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
