import { useId, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { SITE_CONTACT } from '../data/siteData';

interface QuoteFormProps {
  title?: string;
  description?: string;
  defaultFrom?: string;
  compact?: boolean;
}

interface FormValues {
  name: string;
  mobile: string;
  email: string;
  shiftDate: string;
  fromCity: string;
  toCity: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function QuoteForm({
  title = 'Want to Shift House or Office? Get a Free Quote',
  description = 'Share your moving details below for verified estimates from top-rated packers and movers.',
  defaultFrom = '',
  compact = false,
}: QuoteFormProps) {
  const uid = useId();
  const [values, setValues] = useState<FormValues>({
    name: '',
    mobile: '',
    email: '',
    shiftDate: '',
    fromCity: defaultFrom,
    toCity: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const fromRef = useRef<HTMLInputElement>(null);
  const toRef = useRef<HTMLInputElement>(null);

  const validateField = (field: keyof FormValues, val: string): string => {
    const trimmed = val.trim();
    switch (field) {
      case 'name':
        return trimmed.length < 2 ? 'Please enter your full name.' : '';
      case 'mobile':
        return !/^\d{10}$/.test(trimmed)
          ? 'Please enter a valid 10-digit mobile number.'
          : '';
      case 'email':
        return trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
          ? 'Please enter a valid email address.'
          : '';
      case 'fromCity':
        return trimmed.length < 2 ? 'Please enter your pickup location.' : '';
      case 'toCity':
        return trimmed.length < 2 ? 'Please enter your destination location.' : '';
      default:
        return '';
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    const msg = validateField(field, values[field]);
    if (msg) {
      setErrors((prev) => ({ ...prev, [field]: msg }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {
      name: validateField('name', values.name),
      mobile: validateField('mobile', values.mobile),
      email: validateField('email', values.email),
      fromCity: validateField('fromCity', values.fromCity),
      toCity: validateField('toCity', values.toCity),
    };

    const firstInvalidKey = (Object.keys(nextErrors) as (keyof FormValues)[]).find(
      (k) => Boolean(nextErrors[k]),
    );

    if (firstInvalidKey) {
      setErrors(nextErrors);
      const refMap = {
        name: nameRef,
        mobile: mobileRef,
        email: emailRef,
        shiftDate: dateRef,
        fromCity: fromRef,
        toCity: toRef,
      };
      refMap[firstInvalidKey].current?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const whatsappSummaryUrl = `https://wa.me/91${SITE_CONTACT.jioPhone}?text=${encodeURIComponent(
    `Hello FatShe Team, Quote Request:\nName: ${values.name}\nMobile: ${values.mobile}\nEmail: ${values.email || 'N/A'}\nDate: ${values.shiftDate || 'Flexible'}\nFrom: ${values.fromCity}\nTo: ${values.toCity}`,
  )}`;

  return (
    <div className={compact ? '' : 'quote-card'}>
      {!compact && (
        <>
          <h2 className="quote-card__title" id={`${uid}-heading`}>
            {title}
          </h2>
          <p className="quote-card__desc">{description}</p>
        </>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={compact ? undefined : `${uid}-heading`}
      >
        <div className="form-grid form-grid--two">
          <div className="field">
            <label htmlFor={`${uid}-name`} className="field__label">
              Full Name <span className="field__required" aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id={`${uid}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required
              className="field__input"
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${uid}-name-err` : undefined}
              placeholder="e.g. Rahul Sharma"
            />
            {errors.name && (
              <span id={`${uid}-name-err`} className="field__error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor={`${uid}-mobile`} className="field__label">
              Mobile Number <span className="field__required" aria-hidden="true">*</span>
            </label>
            <input
              ref={mobileRef}
              id={`${uid}-mobile`}
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              required
              className="field__input"
              value={values.mobile}
              onChange={(e) => handleChange('mobile', e.target.value.replace(/\D/g, ''))}
              onBlur={() => handleBlur('mobile')}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? `${uid}-mobile-err` : undefined}
              placeholder="10-digit mobile number"
            />
            {errors.mobile && (
              <span id={`${uid}-mobile-err`} className="field__error">
                {errors.mobile}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor={`${uid}-email`} className="field__label">
              Email Address
            </label>
            <input
              ref={emailRef}
              id={`${uid}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              className="field__input"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${uid}-email-err` : undefined}
              placeholder="you@example.com"
            />
            {errors.email && (
              <span id={`${uid}-email-err`} className="field__error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor={`${uid}-date`} className="field__label">
              Date of Shifting
            </label>
            <input
              ref={dateRef}
              id={`${uid}-date`}
              name="shiftDate"
              type="date"
              className="field__input"
              value={values.shiftDate}
              onChange={(e) => handleChange('shiftDate', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor={`${uid}-from`} className="field__label">
              Shifting From <span className="field__required" aria-hidden="true">*</span>
            </label>
            <input
              ref={fromRef}
              id={`${uid}-from`}
              name="fromCity"
              type="text"
              required
              className="field__input"
              value={values.fromCity}
              onChange={(e) => handleChange('fromCity', e.target.value)}
              onBlur={() => handleBlur('fromCity')}
              aria-invalid={Boolean(errors.fromCity)}
              aria-describedby={errors.fromCity ? `${uid}-from-err` : undefined}
              placeholder="City / Locality"
            />
            {errors.fromCity && (
              <span id={`${uid}-from-err`} className="field__error">
                {errors.fromCity}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor={`${uid}-to`} className="field__label">
              Shifting To <span className="field__required" aria-hidden="true">*</span>
            </label>
            <input
              ref={toRef}
              id={`${uid}-to`}
              name="toCity"
              type="text"
              required
              className="field__input"
              value={values.toCity}
              onChange={(e) => handleChange('toCity', e.target.value)}
              onBlur={() => handleBlur('toCity')}
              aria-invalid={Boolean(errors.toCity)}
              aria-describedby={errors.toCity ? `${uid}-to-err` : undefined}
              placeholder="Destination City / Locality"
            />
            {errors.toCity && (
              <span id={`${uid}-to-err`} className="field__error">
                {errors.toCity}
              </span>
            )}
          </div>
        </div>

        <div style={{ marginBlockStart: '1rem' }}>
          <button type="submit" className="btn btn--primary btn--full">
            <Send size={18} aria-hidden="true" />
            Get Free Moving Quotes
          </button>
        </div>

        {submitted && (
          <div className="form-status" role="status" aria-live="polite">
            <p style={{ marginBlockEnd: '0.5rem', fontWeight: 600 }}>
              Thank you, {values.name}! Your quote request from {values.fromCity} to{' '}
              {values.toCity} is ready.
            </p>
            <a
              href={whatsappSummaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Send Details on WhatsApp Now
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
