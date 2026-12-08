/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Certificates & Awards Showcase with Detail Inspector
 */

import React, { useMemo, useRef, useState, useId } from 'react';
import {
  CERTIFICATES_AND_AWARDS,
  COMPANY_INFO,
  AwardCertificateItem,
} from '../data/company';
import { ServiceCategory } from '../types/app';
import { useDialogBehavior } from '../hooks/useDialogBehavior';
import { Icon, IconName } from './Icon';

interface CertificatesAwardsSectionProps {
  onOpenContactModal?: (service?: ServiceCategory) => void;
  bgClass?: string;
}

type CredentialFilter = 'all' | 'testimonial' | 'certificate' | 'award';

function getCategoryMeta(category: AwardCertificateItem['category']): {
  label: string;
  icon: IconName;
  modifier: string;
} {
  if (category === 'testimonial') {
    return { label: 'Client Testimonial', icon: 'quote', modifier: 'ks-record--testimonial' };
  }
  if (category === 'award') {
    return { label: 'Award', icon: 'award', modifier: 'ks-record--award' };
  }
  return { label: 'Certificate', icon: 'file-check', modifier: 'ks-record--certificate' };
}

export const CertificatesAwardsSection: React.FC<CertificatesAwardsSectionProps> = ({
  onOpenContactModal,
  bgClass = 'ks-section--ivory',
}) => {
  const [activeTab, setActiveTab] = useState<CredentialFilter>('all');
  const [selectedRecord, setSelectedRecord] = useState<AwardCertificateItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const modalRef = useRef<HTMLDivElement>(null);
  const modalTitleId = useId();

  useDialogBehavior(Boolean(selectedRecord), () => setSelectedRecord(null), modalRef);

  const certificateCount = useMemo(
    () => CERTIFICATES_AND_AWARDS.filter((item) => item.category === 'certificate').length,
    []
  );
  const awardCount = useMemo(
    () => CERTIFICATES_AND_AWARDS.filter((item) => item.category === 'award').length,
    []
  );
  const testimonialCount = useMemo(
    () => CERTIFICATES_AND_AWARDS.filter((item) => item.category === 'testimonial').length,
    []
  );

  const filteredItems = useMemo(() => {
    if (activeTab === 'all') return CERTIFICATES_AND_AWARDS;
    return CERTIFICATES_AND_AWARDS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const isWhiteBg = bgClass === 'ks-section--white' || bgClass === 'bg-white';
  const resolvedSectionClass = isWhiteBg ? 'ks-section ks-section--white' : 'ks-section ks-section--ivory';

  return (
    <section
      id="certificates-awards-section"
      aria-labelledby="certificates-awards-heading"
      className={resolvedSectionClass}
    >
      <div className="corporate-container ks-stack">
        <div className="ks-section-head ks-section-head--lg-row">
          <hgroup className="ks-section-head__copy">
            <span className="ks-kicker">Credentials, Honors &amp; Client Reviews</span>
            <h2 id="certificates-awards-heading" className="ks-heading-lg">
              Certificates, Awards &amp; Client Testimonials
            </h2>
            <p className="ks-lead">
              {`Verified structural credentials, regional honors, and client testimonials across commercial, residential, and civil surveying projects by ${COMPANY_INFO.name}.`}
            </p>
          </hgroup>

          <div
            role="group"
            aria-label="Filter certificates, awards, and client testimonials"
            className={`ks-tab-bar ${isWhiteBg ? 'ks-tab-bar--ivory' : ''}`}
          >
            {[
              { id: 'all' as const, label: 'All Records', count: CERTIFICATES_AND_AWARDS.length },
              { id: 'testimonial' as const, label: 'Testimonials', count: testimonialCount },
              { id: 'certificate' as const, label: 'Certificates', count: certificateCount },
              { id: 'award' as const, label: 'Awards', count: awardCount },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`ks-tab-btn ${isActive ? 'ks-tab-btn--active' : ''}`}
                >
                  <span>{tab.label}</span>
                  <span className="ks-tab-count">{`(${tab.count})`}</span>
                </button>
              );
            })}
          </div>
        </div>

        <article className="ks-feature-banner">
          <div className="ks-feature-banner__copy">
            <p className="ks-feature-banner__meta">
              <Icon name="shield-check" className="ks-icon ks-icon--md ks-icon--gold" />
              <strong>Featured EPC Certificate</strong>
              <span aria-hidden="true">·</span>
              <time dateTime="2026-04-30" className="font-numeric">30 April 2026</time>
              <span aria-hidden="true">·</span>
              <span>Tuneri, Kozhikode</span>
            </p>

            <h3 className="ks-feature-banner__title">
              Govt. ITI Building Structural Completion Certificate
            </h3>

            <p className="ks-feature-banner__text">
              {'Issued by '}
              <strong>Selmec Engineering Construction</strong>
              {' (ISO 9001:2015 Certified EPC Engineering Firm), certifying K S Associates\u2019 subcontract structural execution of RCC foundations, columns, floor beams, and suspended slabs in strict conformance with engineering drawings.'}
            </p>
          </div>

          <div className="ks-feature-banner__cta">
            <button
              type="button"
              onClick={() => setSelectedRecord(CERTIFICATES_AND_AWARDS[0])}
              className="ks-btn ks-btn--gold"
            >
              <span>Inspect Official Record</span>
              <Icon name="arrow-right" />
            </button>
          </div>
        </article>

        <div
          className="ks-showcase-viewport"
          aria-label="Certificates, awards, and client testimonials showcase"
        >
          <div className="ks-showcase-track">
            {filteredItems.map((item, itemIdx) => {
              const isTestimonial = item.category === 'testimonial';
              const meta = getCategoryMeta(item.category);
              return (
                <article
                  key={item.id}
                  className={`ks-card ks-interactive-card ks-showcase-card ${meta.modifier}`}
                >
                  <figure className="ks-card__media ks-card__media--bordered">
                    {failedImages[item.id] ? (
                      <div className="ks-media-fallback">
                        <Icon name={meta.icon} className="ks-icon ks-icon--xl ks-icon--gold" />
                        <span className="ks-media-fallback__label">{item.domain}</span>
                      </div>
                    ) : (
                      <picture>
                        {item.thumbnailWebp && <source srcSet={item.thumbnailWebp} type="image/webp" />}
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={880}
                          height={550}
                          loading={itemIdx < 2 ? 'eager' : 'lazy'}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(item.id)}
                          className="ks-card__img"
                        />
                      </picture>
                    )}

                    <figcaption className="ks-caption-scrim">
                      <span className="ks-caption-label">
                        <Icon name={meta.icon} className="ks-icon ks-icon--gold" />
                        {meta.label}
                      </span>
                      <time className="font-numeric">{item.date}</time>
                    </figcaption>
                  </figure>

                  <div className="ks-card__body">
                    <p className="ks-card__meta ks-card__meta--split">
                      <span className="ks-record-accent">
                        {isTestimonial ? item.location : item.referenceCode}
                      </span>
                      <span className="font-numeric ks-record-ref">
                        {isTestimonial ? item.referenceCode : meta.label}
                      </span>
                    </p>
                    <h3 className="ks-card__title ks-clamp-2">{item.title}</h3>
                    {isTestimonial && (
                      <blockquote className="ks-body-copy ks-clamp-3">
                        {`\u201C${item.quote || item.summary}\u201D`}
                      </blockquote>
                    )}
                  </div>

                  <div className="ks-card__footer ks-card__footer--white">
                    <div className="ks-issuer-wrap">
                      <span className="ks-issuer-name">{item.issuer}</span>
                      {isTestimonial && item.issuerNote && (
                        <span className="ks-issuer-note">{item.issuerNote}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedRecord(item)}
                      className="ks-link-action ks-stretched-trigger"
                    >
                      <span>{isTestimonial ? 'Read Review' : 'Inspect'}</span>
                      <Icon name="arrow-right" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible Certificate, Award & Client Testimonial Inspection Modal */}
      {selectedRecord && (
        <div onClick={() => setSelectedRecord(null)} className="ks-modal-backdrop">
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={modalTitleId}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="ks-modal-panel"
          >
            <header className="ks-modal-header">
              <div className="ks-modal-header__meta">
                <Icon
                  name={
                    selectedRecord.category === 'testimonial'
                      ? 'quote'
                      : selectedRecord.category === 'award'
                        ? 'award'
                        : 'shield-check'
                  }
                  className="ks-icon ks-icon--md ks-icon--gold"
                />
                <span className="ks-modal-header__tag">
                  {selectedRecord.category === 'testimonial'
                    ? 'Client Testimonial & Project Record'
                    : selectedRecord.category === 'award'
                      ? 'Award & Citation Record'
                      : 'Official Certificate Record'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-numeric">{selectedRecord.referenceCode}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="ks-icon-btn"
                aria-label="Close inspection dialog"
              >
                <Icon name="x" className="ks-icon ks-icon--lg" />
              </button>
            </header>

            <div className="ks-modal-body">
              <div className="ks-certificate-frame">
                <div className="ks-certificate-inner">
                  <figure className="ks-certificate-media">
                    {failedImages[selectedRecord.id] ? (
                      <div className="ks-media-fallback">
                        <Icon
                          name={selectedRecord.category === 'testimonial' ? 'quote' : 'award'}
                          className="ks-icon ks-icon--xl ks-icon--gold"
                        />
                        <span className="ks-media-fallback__label">{selectedRecord.domain}</span>
                      </div>
                    ) : (
                      <picture>
                        {selectedRecord.thumbnailWebp && (
                          <source srcSet={selectedRecord.thumbnailWebp} type="image/webp" />
                        )}
                        <img
                          src={selectedRecord.image}
                          alt={selectedRecord.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(selectedRecord.id)}
                          className="ks-card__img"
                        />
                      </picture>
                    )}
                  </figure>

                  <div className="ks-certificate-head">
                    <div className="ks-stack-sm">
                      <span className="ks-kicker">
                        {selectedRecord.category === 'testimonial'
                          ? `${selectedRecord.clientRole || 'Client'} Review · Verified Project`
                          : selectedRecord.category === 'award'
                            ? 'Recognition & Engineering Award'
                            : 'Certificate & Registration Record'}
                      </span>
                      <h3 id={modalTitleId} className="ks-heading-lg">
                        {selectedRecord.title}
                      </h3>
                      <p className="ks-body-copy">
                        {selectedRecord.category === 'testimonial' ? 'Endorsed by ' : 'Awarded to '}
                        <strong>
                          {selectedRecord.category === 'testimonial'
                            ? selectedRecord.issuer
                            : selectedRecord.recipient}
                        </strong>
                      </p>
                    </div>

                    <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
                      <circle cx="34" cy="34" r="31" fill="#343A24" stroke="#C6A65B" strokeWidth="2" />
                      <circle cx="34" cy="34" r="24" fill="none" stroke="#C6A65B" strokeWidth="0.9" strokeDasharray="3 2" />
                      <path d="M34 15L38.5 29.5L53 34L38.5 38.5L34 53L29.5 38.5L15 34L29.5 29.5Z" fill="#C6A65B" opacity="0.25" />
                      <text x="34" y="38" textAnchor="middle" fill="#DECA8D" fontSize="13" fontWeight="700" fontFamily="Georgia, serif">KS</text>
                    </svg>
                  </div>

                  {selectedRecord.category === 'testimonial' && selectedRecord.quote && (
                    <blockquote className="ks-certificate-quote">
                      <Icon name="quote" className="ks-icon ks-icon--lg ks-icon--accent" />
                      <p className="ks-certificate-quote__text">
                        {`\u201C${selectedRecord.quote}\u201D`}
                      </p>
                      <footer className="ks-certificate-quote__cite">
                        {`\u2014 ${selectedRecord.issuer}${selectedRecord.issuerNote ? ` · ${selectedRecord.issuerNote}` : ''}`}
                      </footer>
                    </blockquote>
                  )}

                  <dl className="ks-record-specs">
                    <div>
                      <dt>
                        {selectedRecord.category === 'testimonial' ? 'Client / Signatory' : 'Issuing Authority'}
                      </dt>
                      <dd>{selectedRecord.issuer}</dd>
                    </div>
                    <div>
                      <dt>Date / Period</dt>
                      <dd className="font-numeric">
                        <Icon name="calendar" className="ks-icon ks-icon--gold" />
                        <time>{selectedRecord.date}</time>
                      </dd>
                    </div>
                    <div>
                      <dt>Location</dt>
                      <dd>
                        <Icon name="map-pin" className="ks-icon ks-icon--gold" />
                        <span>{selectedRecord.location}</span>
                      </dd>
                    </div>
                  </dl>

                  <div className="ks-stack-sm">
                    <h4 className="ks-kicker">{`Scope / Project: ${selectedRecord.domain}`}</h4>
                    <p className="ks-body-copy">{selectedRecord.summary}</p>
                  </div>

                  <div className="ks-stack-sm">
                    <h4 className="ks-kicker">
                      {selectedRecord.category === 'testimonial'
                        ? 'Delivered Project Outcomes'
                        : 'Key Certified Scope & Highlights'}
                    </h4>
                    <ul className="ks-checklist-grid">
                      {selectedRecord.highlights.map((point, idx) => (
                        <li key={idx} className="ks-checklist-item">
                          <Icon name="check-circle" className="ks-icon ks-icon--accent" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedRecord.disclaimer && (
                    <p className="ks-subcontract-box">{`Note: ${selectedRecord.disclaimer}`}</p>
                  )}
                </div>
              </div>

              <footer className="ks-modal-footer">
                <span className="ks-card__note">
                  Project records and client verification contacts are available on request at our Feroke office.
                </span>
                <div className="ks-lightbox-nav">
                  {onOpenContactModal && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRecord(null);
                        onOpenContactModal();
                      }}
                      className="ks-btn ks-btn--olive"
                    >
                      {selectedRecord.category === 'testimonial'
                        ? 'Discuss Similar Project'
                        : 'Request Verification Copy'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedRecord(null)}
                    className="ks-btn ks-btn--subtle"
                  >
                    Close
                  </button>
                </div>
              </footer>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
