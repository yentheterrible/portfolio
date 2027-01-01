import { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Copy,
  Github,
  MessageCircle,
  Check,
} from 'lucide-react';
import { email, discord, github } from '../data';

function CopyButton({ value, label }: { value: string; label: string }) {
  const [feedback, setFeedback] = useState('');
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), 3500);
    return () => clearTimeout(timer);
  }, [feedback]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback('Copied');
    } catch {
      setFeedback('Copy failed. Select the text to copy it.');
    }
  }
  return (
    <div className="relative">
      <button
        className="icon"
        onClick={copy}
        aria-label={'Copy ' + label}
        title={'Copy ' + label}
      >
        {feedback === 'Copied' ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span className="feedback" role="status">
        {feedback}
      </span>
    </div>
  );
}

export function Contact() {
  return (
    <>
      <section aria-labelledby="contact-title" id="contact" tabIndex={-1}>
        <div className="shell split">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>
              Have a question about a project or an idea to work on together?
            </p>
          </div>
          <div className="contact-list">
            <div>
              <a href={'mailto:' + email}>
                <Mail />
                {email}
              </a>
              <CopyButton value={email} label="email address" />
            </div>
            <div>
              <span>
                <MessageCircle />
                <span className="sr-only">Discord username</span>
                {discord}
              </span>
              <CopyButton value={discord} label="Discord username" />
            </div>
            <a href={github}>
              <Github />
              @yentheterrible
              <ArrowUpRight className="ml-auto mr-3" />
            </a>
          </div>
        </div>
      </section>
      <footer className="shell flex justify-between">
        <a href={github + '/portfolio'}>
          Site source <ArrowUpRight size={16} />
        </a>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
