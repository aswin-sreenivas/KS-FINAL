/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Corporate Enquiry Form Component
 */

import React, { useState, useEffect, useId } from 'react';
import { COMPANY_INFO } from '../data/company';
import {
  FORM_ENDPOINT,
  GOOGLE_SHEETS_WEBHOOK_URL,
  isValidGoogleSheetsWebhook,
} from '../config/site';
import { ServiceCategory } from '../types/app';
import { saveStoredEnquiry } from '../utils/storage';
import { Icon } from './Icon';

interface ContactFormProps {
  defaultService?: ServiceCategory | '';
  onSuccess?: () => void;
  className?: string;
}

export interface EnquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: ServiceCategory | '';
  projectLocation: string;
  message: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormState, string>>;

export function normalizeIndianPhone(rawPhone: string): string | null {
  const trimmed = rawPhone.trim();
  if (!trimmed || !/^[0-9+\s\-()]+$/.test(trimmed)) {
    return null;
  }

  const compact = trimmed.replace(/[\s\-()]/g, '');
  let localDigits = compact;

  if (compact.startsWith('+91')) {
    localDigits = compact.slice(3);
  } else if (compact.startsWith('91') && compact.length === 12) {
    localDigits = compact.slice(2);
  } else if (compact.startsWith('+')) {
    return null;
  }

  return /^\d{10}$/.test(localDigits) ? localDigits : null;
}

export function validateEnquiryForm(data: EnquiryFormState): EnquiryFormErrors {
  const errs: EnquiryFormErrors = {};

  if (!data.fullName.trim()) {
    errs.fullName = 'Full Name is required';
  }

  if (!data.phone.trim()) {
    errs.phone = 'Phone number is required';
  } else if (!normalizeIndianPhone(data.phone)) {
    errs.phone = 'Please enter a valid 10-digit phone number (optional +91 prefix)';
  }

  if (!data.email.trim()) {
    errs.email = 'Email address is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errs.email = 'Please provide a valid email address';
  }

  if (!data.serviceRequired) {
    errs.serviceRequired = 'Please select a service (Construction or Survey)';
  }

  if (!data.projectLocation.trim()) {
    errs.projectLocation = 'Project location is required';
  }

  const detailsTrimmed = data.message.trim();
  if (!detailsTrimmed) {
    errs.message = 'Please enter your project details';
  } else if (detailsTrimmed.length < 10) {
    errs.message = 'Please provide at least 10 characters describing your project';
  }

  return errs;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  defaultService = '',
  onSuccess,
  className = '',
}) => {
  const formIdPrefix = useId();

  const [formData, setFormData] = useState<EnquiryFormState>({
    fullName: '',
    phone: '',
    email: '',
    serviceRequired: defaultService || '',
    projectLocation: '',
    message: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState('');

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      serviceRequired: defaultService || prev.serviceRequired,
    }));
  }, [defaultService]);

  const updateField = <K extends keyof EnquiryFormState>(
    field: K,
    value: EnquiryFormState[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (submitError) {
      setSubmitError('');
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const buildWhatsAppUrl = (refCode?: string) => {
    const lines = [
      'Hello K S Associates,',
      refCode ? `Enquiry Ref: ${refCode}` : null,
      `Name: ${formData.fullName.trim() || '-'}`,
      `Phone: ${formData.phone.trim() || '-'}`,
      `Email: ${formData.email.trim() || '-'}`,
      `Service: ${formData.serviceRequired || '-'}`,
      `Project Location: ${formData.projectLocation.trim() || '-'}`,
      `Project Details: ${formData.message.trim() || '-'}`,
    ].filter(Boolean);

    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) {
      return;
    }

    if (honeypot.trim().length > 0) {
      setReferenceId(`KSA-${Date.now().toString().slice(-6)}`);
      setSubmissionSuccess(true);
      return;
    }

    const validationErrors = validateEnquiryForm(formData);
    setErrors(validationErrors);
    setSubmitError('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    const trimmedPayload = {
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      serviceRequired: formData.serviceRequired,
      projectLocation: formData.projectLocation.trim(),
      message: formData.message.trim(),
    };

    const generatedRef = `KSA-${Date.now().toString().slice(-6)}`;
    const submittedAt = new Date().toISOString();
    const isPlaceholderFormspree = FORM_ENDPOINT.includes('YOUR_FORM_ID');
    const hasGoogleSheetsWebhook = isValidGoogleSheetsWebhook(GOOGLE_SHEETS_WEBHOOK_URL);

    try {
      const requests: Promise<void>[] = [];

      if (hasGoogleSheetsWebhook) {
        requests.push(
          fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors',
            redirect: 'follow',
            headers: {
              'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify({
              referenceId: generatedRef,
              submittedAt,
              fullName: trimmedPayload.fullName,
              phone: trimmedPayload.phone,
              email: trimmedPayload.email,
              serviceRequired: trimmedPayload.serviceRequired,
              projectLocation: trimmedPayload.projectLocation,
              projectDetails: trimmedPayload.message,
            }),
          }).then(() => undefined)
        );
      }

      if (!isPlaceholderFormspree) {
        requests.push(
          fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              referenceId: generatedRef,
              submittedAt,
              fullName: trimmedPayload.fullName,
              phone: trimmedPayload.phone,
              email: trimmedPayload.email,
              service: trimmedPayload.serviceRequired,
              projectLocation: trimmedPayload.projectLocation,
              projectDetails: trimmedPayload.message,
              _subject: `New Enquiry (${generatedRef}) – ${trimmedPayload.serviceRequired}`,
            }),
          }).then((response) => {
            if (!response.ok) {
              throw new Error(`Submission failed with status ${response.status}`);
            }
          })
        );
      }

      if (requests.length > 0) {
        await Promise.all(requests);
      }

      saveStoredEnquiry({
        ref: generatedRef,
        ...trimmedPayload,
        submittedAt,
      });

      setReferenceId(generatedRef);
      setSubmissionSuccess(true);

      if (onSuccess) {
        onSuccess();
      }
    } catch {
      setSubmitError(
        'We could not submit the form over the network right now. Please try again or send your details directly via WhatsApp below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submissionSuccess) {
    return (
      <div role="status" aria-live="polite" className="ks-form-success">
        <div className="ks-form-success__badge">
          <Icon name="check-circle" className="ks-icon ks-icon--lg" />
        </div>
        <div>
          <h3 className="ks-heading-md">Enquiry Submitted</h3>
          <p className="ks-form-success__ref">
            {'Reference Number: '}
            <span className="font-numeric ks-form-success__code">{referenceId}</span>
          </p>
        </div>
        <p className="ks-form-success__copy">
          {'Thank you, '}
          <strong>{formData.fullName}</strong>
          {'. Your enquiry regarding '}
          <strong>{formData.serviceRequired}</strong>
          {' at '}
          <strong>{formData.projectLocation}</strong>
          {' has been logged. For fastest response from our engineering desk, you can also send these details directly on WhatsApp.'}
        </p>

        <div className="ks-form-actions ks-form-actions--row">
          <a
            href={buildWhatsAppUrl(referenceId)}
            target="_blank"
            rel="noopener noreferrer"
            className="ks-btn ks-btn--wa"
          >
            <Icon name="message-square" className="ks-icon ks-icon--md" />
            <span>Send via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmissionSuccess(false);
              setErrors({});
              setSubmitError('');
              setFormData({
                fullName: '',
                phone: '',
                email: '',
                serviceRequired: defaultService || '',
                projectLocation: '',
                message: '',
              });
            }}
            className="ks-btn ks-btn--subtle"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const fullNameId = `${formIdPrefix}-fullName`;
  const phoneId = `${formIdPrefix}-phone`;
  const emailId = `${formIdPrefix}-email`;
  const serviceId = `${formIdPrefix}-service`;
  const locationId = `${formIdPrefix}-location`;
  const messageId = `${formIdPrefix}-message`;

  return (
    <form onSubmit={handleSubmit} noValidate className={`ks-form-grid ${className}`.trim()}>
      <input
        name="_gotcha"
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="new-password"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="ks-sr-only"
      />

      {submitError && (
        <div role="alert" className="ks-alert">
          <div className="ks-alert__row">
            <Icon name="alert-circle" className="ks-icon ks-icon--md ks-icon--danger" />
            <span>{submitError}</span>
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="ks-btn ks-btn--olive"
          >
            <Icon name="message-square" className="ks-icon" />
            <span>Send via WhatsApp Instead</span>
          </a>
        </div>
      )}

      <div className="ks-field">
        <label htmlFor={fullNameId} className="ks-label">
          {'Full Name '}
          <span className="ks-required-mark" aria-hidden="true">*</span>
        </label>
        <input
          id={fullNameId}
          name="fullName"
          type="text"
          autoComplete="name"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? `${fullNameId}-error` : undefined}
          value={formData.fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
          placeholder="Enter your full name"
          className={`ks-input ${errors.fullName ? 'ks-input--error' : ''}`.trim()}
        />
        {errors.fullName && (
          <p id={`${fullNameId}-error`} role="alert" className="ks-field-error">
            <Icon name="alert-circle" className="ks-icon" />
            {errors.fullName}
          </p>
        )}
      </div>

      <fieldset className="ks-form-grid ks-form-grid--2">
        <legend className="ks-sr-only">Contact Details</legend>
        <div className="ks-field">
          <label htmlFor={phoneId} className="ks-label">
            {'Phone Number '}
            <span className="ks-required-mark" aria-hidden="true">*</span>
          </label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
            value={formData.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder={COMPANY_INFO.displayPhone}
            className={`ks-input ${errors.phone ? 'ks-input--error' : ''}`.trim()}
          />
          {errors.phone && (
            <p id={`${phoneId}-error`} role="alert" className="ks-field-error">
              <Icon name="alert-circle" className="ks-icon" />
              {errors.phone}
            </p>
          )}
        </div>

        <div className="ks-field">
          <label htmlFor={emailId} className="ks-label">
            {'Email Address '}
            <span className="ks-required-mark" aria-hidden="true">*</span>
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${emailId}-error` : undefined}
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="name@domain.com"
            className={`ks-input ${errors.email ? 'ks-input--error' : ''}`.trim()}
          />
          {errors.email && (
            <p id={`${emailId}-error`} role="alert" className="ks-field-error">
              <Icon name="alert-circle" className="ks-icon" />
              {errors.email}
            </p>
          )}
        </div>
      </fieldset>

      <div className="ks-field">
        <label htmlFor={serviceId} className="ks-label">
          {'Service Required '}
          <span className="ks-required-mark" aria-hidden="true">*</span>
        </label>
        <select
          id={serviceId}
          name="serviceRequired"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.serviceRequired)}
          aria-describedby={errors.serviceRequired ? `${serviceId}-error` : undefined}
          value={formData.serviceRequired}
          onChange={(e) => updateField('serviceRequired', e.target.value as ServiceCategory | '')}
          className={`ks-input ${errors.serviceRequired ? 'ks-input--error' : ''}`.trim()}
        >
          <option value="">Select Service (Construction / Survey)</option>
          <option value="Construction">Construction (Building &amp; RCC Structural Works)</option>
          <option value="Survey">Survey (Plot Boundary, Topography &amp; Baselines)</option>
        </select>
        {errors.serviceRequired && (
          <p id={`${serviceId}-error`} role="alert" className="ks-field-error">
            <Icon name="alert-circle" className="ks-icon" />
            {errors.serviceRequired}
          </p>
        )}
      </div>

      <div className="ks-field">
        <label htmlFor={locationId} className="ks-label">
          {'Project Location '}
          <span className="ks-required-mark" aria-hidden="true">*</span>
        </label>
        <input
          id={locationId}
          name="projectLocation"
          type="text"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.projectLocation)}
          aria-describedby={errors.projectLocation ? `${locationId}-error` : undefined}
          value={formData.projectLocation}
          onChange={(e) => updateField('projectLocation', e.target.value)}
          placeholder="e.g. Feroke, Calicut / Kozhikode"
          className={`ks-input ${errors.projectLocation ? 'ks-input--error' : ''}`.trim()}
        />
        {errors.projectLocation && (
          <p id={`${locationId}-error`} role="alert" className="ks-field-error">
            <Icon name="alert-circle" className="ks-icon" />
            {errors.projectLocation}
          </p>
        )}
      </div>

      <div className="ks-field">
        <label htmlFor={messageId} className="ks-label">
          {'Project Details '}
          <span className="ks-required-mark" aria-hidden="true">*</span>
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={4}
          minLength={10}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${messageId}-error` : undefined}
          value={formData.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Describe plot size, proposed floors, structural scope, or surveying requirements (min. 10 characters)..."
          className={`ks-input ks-input--textarea ${errors.message ? 'ks-input--error' : ''}`.trim()}
        />
        {errors.message && (
          <p id={`${messageId}-error`} role="alert" className="ks-field-error">
            <Icon name="alert-circle" className="ks-icon" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="ks-form-actions ks-form-actions--row">
        <button type="submit" disabled={isSubmitting} className="ks-btn ks-btn--olive ks-btn--grow">
          {isSubmitting ? (
            <>
              <Icon name="loader" className="ks-icon ks-icon--md ks-icon--spin ks-icon--gold" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Icon name="send" className="ks-icon ks-icon--md" />
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="ks-btn ks-btn--subtle"
        >
          <Icon name="message-square" className="ks-icon ks-icon--md ks-icon--wa" />
          <span>Send via WhatsApp</span>
        </a>
      </div>

      <div className="ks-form-footnote">
        <span>Office: Feroke, Calicut</span>
        <a href={`tel:${COMPANY_INFO.phone}`} className="ks-form-phone">
          <Icon name="phone" className="ks-icon ks-icon--gold" />
          <span>
            {'Call: '}
            <strong className="font-numeric">{COMPANY_INFO.displayPhone}</strong>
          </span>
        </a>
      </div>
    </form>
  );
};
