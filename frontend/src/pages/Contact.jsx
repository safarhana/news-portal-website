import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  HelpCircle,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import API from '../api/axios';
import toast from 'react-hot-toast';

const faqs = [
  {
    q: 'How do I submit an anonymous investigative tip or leak?',
    a: 'For sensitive leaks or whistleblower material, our editorial team accepts encrypted correspondence via Signal (+1-800-555-NEWS) or PGP encrypted email at leaks@chronicle.news.',
  },
  {
    q: 'Can freelance journalists submit pitches or op-eds?',
    a: 'Yes! We actively commission independent reporting. You can register an author account to submit drafts, or email pitches with recent clips directly to opinion@chronicle.news.',
  },
  {
    q: 'What is The Chronicle’s policy on corrections and verification?',
    a: 'We adhere to the International Fact-Checking Network standards. Any factual discrepancy brought to our attention is reviewed by senior editors and corrected transparently with an editor note.',
  },
  {
    q: 'Can universities or news outlets syndicate The Chronicle articles?',
    a: 'Syndication rights and academic republishing licenses can be arranged by contacting our rights department at syndication@chronicle.news.',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error('Please fill in all contact fields');
      return;
    }

    setLoading(true);
    try {
      await API.post('/contact', formData);
      setSubmitted(true);
      toast.success('Your message has been sent to our editorial desk!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Contact submission error:', error);
      toast.error(error.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
          Reach Our Newsroom
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">
          Contact The Chronicle Editorial Team
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Have a news tip, press release, correction request, or editorial inquiry?
          We welcome direct communication from our readers and sources worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column (7 cols): Contact Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              Send an Editorial Inquiry
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Messages are monitored by the duty editor 24/7.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                Inquiry Dispatched Successfully
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed">
                Thank you for contacting The Chronicle. A member of our newsroom
                will review your submission and reply via email within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-bold text-red-600 hover:underline pt-2"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Subject / Department *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="e.g. Investigation Tip regarding clean energy project"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Message / Details *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Provide background information, context, or questions..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition-all hover:scale-[1.01]"
              >
                <Send className="w-4 h-4" />
                {loading ? 'Transmitting...' : 'Dispatch Message'}
              </button>
            </form>
          )}
        </div>

        {/* Right Column (5 cols): Newsroom Bureaus & Contacts */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-100 dark:bg-slate-900/80 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              Global News Bureaus
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">
                    New York HQ
                  </p>
                  <p className="text-slate-500">
                    450 Lexington Avenue, Floor 18, New York, NY 10017
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">
                    London European Bureau
                  </p>
                  <p className="text-slate-500">
                    10 Fleet Street, London EC4Y 1AU, United Kingdom
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">
                    Editorial Switchboard
                  </p>
                  <p className="text-slate-500 font-mono">+1 (800) 555-NEWS</p>
                  <p className="text-slate-500 font-mono">+44 20 7946 0991</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">
                    Direct Email Lines
                  </p>
                  <p className="text-slate-500">General: press@chronicle.news</p>
                  <p className="text-slate-500">Tips: leaks@chronicle.news</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                All communications sent through this portal are secured with TLS
                encryption. Source anonymity strictly protected.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Asked Editorial Questions */}
      <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
            <HelpCircle className="w-4 h-4" /> Frequently Asked Questions
          </div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Editorial Guidelines & Procedures
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 text-left flex items-center justify-between gap-4 text-sm font-bold text-slate-900 dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    openFaq === idx ? 'rotate-180 text-red-600' : 'text-slate-400'
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 pt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
