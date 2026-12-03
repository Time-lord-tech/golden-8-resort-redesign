import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Facebook, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid') as HTMLElement | null;
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 md:py-32 px-4 sm:px-6 bg-[--color-cream]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[--color-ocean-deep] mb-8 md:mb-10">
            Ready to escape to the shore?
          </h2>
          <div className="divide-y divide-[#0A2540]/12 border-y border-[#0A2540]/12">
            <div className="py-5 flex gap-4 items-start">
              <MapPin size={20} className="text-yellow-700 shrink-0 mt-1" />
              <div>
                <span className="block text-sm text-slate-600 mb-0.5">Location</span>
                <span className="text-[--color-ocean-deep] font-semibold">
                  Ditinagyan, Casiguran, Aurora, Philippines
                </span>
              </div>
            </div>

            <div className="py-5 flex gap-4 items-start">
              <Phone size={20} className="text-yellow-700 shrink-0 mt-1" />
              <div>
                <span className="block text-sm text-slate-600 mb-0.5">Phone or SMS</span>
                <a
                  href="tel:09552916249"
                  className="text-[--color-ocean-deep] font-semibold hover:text-yellow-700 transition-colors"
                >
                  0955-291-6249
                </a>
              </div>
            </div>

            <div className="py-5 flex gap-4 items-start">
              <Facebook size={20} className="text-yellow-700 shrink-0 mt-1" />
              <div>
                <span className="block text-sm text-slate-600 mb-0.5">Facebook page</span>
                <span className="text-[--color-ocean-deep] font-semibold">
                  Golden-8 Beach Resort
                </span>
              </div>
            </div>
          </div>
          <img
            src="/assets/dacf8509-3080-43eb-b543-ed979a7c0391.jpg"
            alt="Golden 8 Beach Resort beachfront sign in Casiguran, Aurora"
            width={1000}
            height={600}
            loading="lazy"
            className="w-full rounded-3xl object-cover h-48 mt-10"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-xl shadow-slate-100/50 border border-[#0A2540]/8"
        >
          <h3 className="font-serif text-2xl font-bold mb-6" style={{ color: '#0A2540' }}>
            Send an inquiry
          </h3>

          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl bg-[#0A2540] text-white p-6 sm:p-8 text-center space-y-4"
            >
              <CheckCircle2 size={44} className="text-[#FBBF24] mx-auto" />
              <h4 className="font-serif text-2xl font-bold">Inquiry ready, {name}.</h4>
              <p className="text-base text-white/80 leading-relaxed">
                Thank you for reaching out to Golden 8 Beach Resort. For immediate cottage availability and instant confirmation, call or text our beachfront desk directly.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <a
                  href="tel:09552916249"
                  className="min-h-[46px] px-6 rounded-xl bg-[#FBBF24] text-[#0A2540] font-bold text-sm inline-flex items-center gap-2 hover:bg-[#fcd34d] transition-colors"
                >
                  <Phone size={15} /> Call 0955-291-6249
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="min-h-[46px] text-white/80 text-sm font-semibold hover:text-white transition-colors cursor-pointer"
                >
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="g8-name"
                  className="block text-sm text-slate-700 font-medium mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="g8-name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="g8-form-input"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="g8-email"
                  className="block text-sm text-slate-700 font-medium mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="g8-email"
                  type="email"
                  inputMode="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  enterKeyHint="next"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="g8-form-input"
                  placeholder="youremail@gmail.com"
                />
              </div>
              <div>
                <label
                  htmlFor="g8-phone"
                  className="block text-sm text-slate-700 font-medium mb-1.5"
                >
                  Phone or Messenger
                </label>
                <input
                  id="g8-phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  enterKeyHint="next"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="g8-form-input"
                  placeholder="09XX XXX XXXX"
                />
              </div>
              <div>
                <label
                  htmlFor="g8-message"
                  className="block text-sm text-slate-700 font-medium mb-1.5"
                >
                  Preferred dates and message
                </label>
                <textarea
                  id="g8-message"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="g8-form-textarea"
                  placeholder="Preferred dates, group size, teepee cottage or family villa..."
                />
              </div>
              <button
                type="submit"
                className="w-full min-h-[52px] text-white py-4 rounded-2xl font-bold hover:opacity-95 transition-opacity shadow-xl cursor-pointer"
                style={{ backgroundColor: '#0A2540' }}
              >
                Send message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
