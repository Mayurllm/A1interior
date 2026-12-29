import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BUSINESS_INFO, PACKAGES } from '../data/interiorsData';
import { supabase } from '../lib/supabase';

export default function EnquirySection({ preselectedPackageId }) {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    packageType: preselectedPackageId || '2bhk',
    locality: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (preselectedPackageId) {
      setFormData((prev) => ({ ...prev, packageType: preselectedPackageId }));
    }
  }, [preselectedPackageId]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = formData.mobile.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const selectedPkg =
        PACKAGES.find((p) => p.id === formData.packageType)?.tabLabel ||
        formData.packageType;

      const { error } = await supabase.from('inquiries').insert([
        {
          full_name: formData.name.trim(),
          mobile_number: formData.mobile.trim(),
          email: formData.email.trim(),
          package_type: formData.packageType,
          locality: formData.locality.trim() || null,
          notes: formData.notes.trim() || null,
        },
      ]);

      if (error) {
        throw error;
      }

      // Send email notification to khanubaidullah50173@gmail.com via Web3Forms (browser-side) + Supabase Edge Function
      const web3FormsKey =
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
        '9e7099d1-235f-4975-9e9a-00139e56ea75';

      await Promise.allSettled([
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `New A1 Interiors Enquiry: ${formData.name.trim()} (${selectedPkg})`,
            from_name: 'A1 Interiors Website',
            replyto: formData.email.trim(),
            name: formData.name.trim(),
            mobile: formData.mobile.trim(),
            email: formData.email.trim(),
            package: selectedPkg,
            locality: formData.locality.trim() || 'Pune / PCMC',
            requirements: formData.notes.trim() || 'None',
          }),
        }),
        supabase.functions.invoke('send-enquiry-email', {
          body: {
            full_name: formData.name.trim(),
            mobile_number: formData.mobile.trim(),
            email: formData.email.trim(),
            package_label: selectedPkg,
            locality: formData.locality.trim() || null,
            notes: formData.notes.trim() || null,
          },
        }),
      ]);

      setSubmitted({
        ...formData,
        packageLabel: selectedPkg,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
    } catch (err) {
      setSubmitError(
        err?.message || 'Could not submit your enquiry right now. Please try again or call us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppSend = () => {
    const selectedPkg =
      PACKAGES.find((p) => p.id === formData.packageType)?.tabLabel ||
      formData.packageType;
    const text = encodeURIComponent(
      `Hello A1 Interiors (${BUSINESS_INFO.founder}), I would like an interior estimate.\nName: ${formData.name || 'Not specified'}\nMobile: ${formData.mobile || 'Not specified'}\nEmail: ${formData.email || 'Not specified'}\nPackage: ${selectedPkg}\nLocality: ${formData.locality || 'Pune / PCMC'}\nNotes: ${formData.notes || '-'}`
    );
    window.open(`https://wa.me/91${BUSINESS_INFO.phones[0]}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="enquiry" className="section-block" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="enquiry-grid">
          <div className="contact-dark-card">
            <div>
              <div
                className="eyebrow"
                style={{ color: 'var(--accent-gold-light)' }}
              >
                CONTACT A1 INTERIORS
              </div>
              <h2
                className="font-serif"
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.85rem)',
                  fontWeight: 500,
                  margin: '0.5rem 0 0.75rem',
                  color: '#fff',
                  lineHeight: 1.08,
                }}
              >
                Let&apos;s Design Your Space Together.
              </h2>
              <p style={{ margin: 0, color: '#cfc7bb', fontSize: '0.94rem' }}>
                Speak directly with <strong>{BUSINESS_INFO.founder}</strong> for a
                free site visit, floor-plan discussion, and transparent quotation in
                Pune &amp; PCMC.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="contact-row">
                <div className="contact-icon-box">
                  <Phone size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', color: '#a89f93', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Call / WhatsApp
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, marginTop: '0.15rem' }}>
                    <a href={`tel:+91${BUSINESS_INFO.phones[0]}`}>
                      +91 {BUSINESS_INFO.phones[0]}
                    </a>{' '}
                    <span style={{ opacity: 0.45 }}>|</span>{' '}
                    <a href={`tel:+91${BUSINESS_INFO.phones[1]}`}>
                      +91 {BUSINESS_INFO.phones[1]}
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-icon-box">
                  <Mail size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', color: '#a89f93', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Email
                  </div>
                  <div style={{ fontSize: '0.98rem', fontWeight: 500, marginTop: '0.15rem', wordBreak: 'break-word' }}>
                    <a href={`mailto:${BUSINESS_INFO.email}`}>
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-icon-box">
                  <MapPin size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', color: '#a89f93', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Studio Address
                  </div>
                  <div style={{ fontSize: '0.94rem', color: '#e6dfd5', marginTop: '0.15rem' }}>
                    {BUSINESS_INFO.address}
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid rgba(255,255,255,0.12)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <span
                className="font-serif"
                style={{
                  fontStyle: 'italic',
                  fontSize: '1.2rem',
                  color: 'var(--accent-gold-light)',
                }}
              >
                “{BUSINESS_INFO.motto}”
              </span>

              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="btn-pill-solid"
                style={{ background: '#25D366', borderColor: '#25D366', color: '#0e2918' }}
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </button>
            </div>
          </div>

          <div className="enquiry-form-card">
            <div className="eyebrow">FREE CONSULTATION &amp; ESTIMATE</div>
            <h3
              className="font-serif"
              style={{
                fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)',
                fontWeight: 500,
                margin: '0.35rem 0 0.4rem',
              }}
            >
              Enquiry Form
            </h3>
            <p style={{ margin: '0 0 1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Share your name, mobile number, email address, and property type—we&apos;ll
              reach out with a customized estimate.
            </p>

            {submitted ? (
              <div
                style={{
                  background: '#eef5ef',
                  border: '1px solid #b6d6bc',
                  borderRadius: '0.9rem',
                  padding: '1.5rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#1b5e20', fontWeight: 700, fontSize: '1.05rem' }}>
                  <CheckCircle2 size={22} />
                  <span>Enquiry Saved!</span>
                </div>
                <p style={{ margin: '0.65rem 0 1rem', fontSize: '0.92rem', color: '#2b472f' }}>
                  Thank you, <strong>{submitted.name}</strong>. Your request for{' '}
                  <strong>{submitted.packageLabel}</strong> has been saved at{' '}
                  {submitted.timestamp}. Ubaidullah Khan&apos;s team will contact you
                  shortly on <strong>{submitted.mobile}</strong> or{' '}
                  <strong>{submitted.email}</strong>.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn-hero-primary"
                    onClick={handleWhatsAppSend}
                  >
                    Also Send on WhatsApp
                  </button>
                  <button
                    type="button"
                    className="btn-pill-outline"
                    onClick={() => {
                      setSubmitted(null);
                      setFormData({
                        name: '',
                        mobile: '',
                        email: '',
                        packageType: preselectedPackageId || '2bhk',
                        locality: '',
                        notes: '',
                      });
                    }}
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div>
                    <label htmlFor="enq-name" className="form-label">
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Rahul Deshmukh"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                    {errors.name && <div className="form-error">{errors.name}</div>}
                  </div>

                  <div className="form-grid form-grid-2">
                    <div>
                      <label htmlFor="enq-mobile" className="form-label">
                        Mobile Number *
                      </label>
                      <input
                        id="enq-mobile"
                        type="tel"
                        className="form-input"
                        placeholder="e.g. 9876543210"
                        value={formData.mobile}
                        onChange={(e) =>
                          setFormData({ ...formData, mobile: e.target.value })
                        }
                        required
                      />
                      {errors.mobile && (
                        <div className="form-error">{errors.mobile}</div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enq-email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        className="form-input"
                        placeholder="e.g. name@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                      />
                      {errors.email && (
                        <div className="form-error">{errors.email}</div>
                      )}
                    </div>
                  </div>

                  <div className="form-grid form-grid-2">
                    <div>
                      <label htmlFor="enq-package" className="form-label">
                        Property / Package
                      </label>
                      <select
                        id="enq-package"
                        className="form-select"
                        value={formData.packageType}
                        onChange={(e) =>
                          setFormData({ ...formData, packageType: e.target.value })
                        }
                      >
                        {PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.tabLabel} ({pkg.price})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="enq-locality" className="form-label">
                        Locality in Pune / PCMC
                      </label>
                      <input
                        id="enq-locality"
                        type="text"
                        className="form-input"
                        placeholder="e.g. Jadhav Wadi, Nigdi, Wakad"
                        value={formData.locality}
                        onChange={(e) =>
                          setFormData({ ...formData, locality: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enq-notes" className="form-label">
                      Project Requirements (Optional)
                    </label>
                    <textarea
                      id="enq-notes"
                      rows={3}
                      className="form-textarea"
                      placeholder="Tell us about your flat, bungalow, shop or office possession date & preferences..."
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                    />
                  </div>

                  {submitError && (
                    <div
                      className="form-error"
                      style={{
                        background: '#fef3f2',
                        border: '1px solid #fecdca',
                        borderRadius: '0.5rem',
                        padding: '0.65rem 0.85rem',
                      }}
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-hero-primary"
                    disabled={isSubmitting}
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      opacity: isSubmitting ? 0.75 : 1,
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="spin" />
                        Saving Enquiry...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Submit Enquiry &amp; Get Estimate
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
