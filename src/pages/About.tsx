/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Corporate Profile: About Us
 */

import React from 'react';
import { COMPANY_INFO, ProjectItem } from '../data/company';
import { PageRoute, ServiceCategory } from '../types/app';
import { ClientsSection } from '../components/ClientsSection';
import { CertificatesAwardsSection } from '../components/CertificatesAwardsSection';
import heroImg1 from '@/src/assets/images/ks_hero_render_1793621473732.jpg';
import constructionRccImg from '@/src/assets/images/ks_construction_rcc_1793621557021.jpg';
import surveyingSiteImg from '@/src/assets/images/ks_surveying_site_1793621570744.jpg';
import cadDrawingImg from '@/src/assets/pdf_extracts/royalvilla_floorplan.png';
import heroImg1Webp from '@/src/assets/optimized/ks_hero_render.webp';
import constructionRccWebp from '@/src/assets/optimized/ks_construction_rcc.webp';
import surveyingSiteWebp from '@/src/assets/optimized/ks_surveying_site.webp';
import cadDrawingWebp from '@/src/assets/optimized/royalvilla_floorplan.webp';
import { Icon } from '../components/Icon';

interface AboutProps {
  onNavigate: (page: PageRoute, hashSection?: string) => void;
  onOpenContactModal: (service?: ServiceCategory) => void;
  onOpenProjectModal?: (project: ProjectItem) => void;
}

export const About: React.FC<AboutProps> = ({
  onOpenContactModal,
  onOpenProjectModal,
}) => {
  return (
    <div className="ks-page-wrap">
      <section className="ks-page-header" aria-labelledby="about-hero-heading">
        <div className="corporate-container">
          <hgroup className="ks-page-header__inner">
            <span className="ks-kicker ks-kicker--light">
              Practice Profile · Engineering Construction &amp; Surveying
            </span>
            <h1 id="about-hero-heading" className="ks-page-header__title">
              About K S Associates
            </h1>
            <p className="ks-page-header__desc">
              An engineering-led practice integrating precision land surveying, CAD site planning, and structural civil execution.
            </p>
          </hgroup>
        </div>
      </section>

      <div className="corporate-container ks-stack-xl">
        {/* SECTION 1: Company Introduction */}
        <section
          aria-labelledby="about-intro-heading"
          className="ks-split-12"
        >
          <div className="ks-col-7 ks-stack-md">
            <hgroup className="ks-stack-xs">
              <span className="ks-kicker">
                Section <span className="font-numeric">01</span> · Corporate Profile
              </span>
              <h2 id="about-intro-heading" className="ks-heading-lg">
                Company Introduction
              </h2>
            </hgroup>

            <div className="ks-prose-stack">
              <p>
                <strong>{COMPANY_INFO.fullName}</strong> is a civil engineering and construction company committed to delivering high-quality construction solutions with excellence, reliability and professionalism. Operating with GSTIN registration{' '}
                <strong className="font-numeric">{COMPANY_INFO.gstin}</strong> from our primary office in the Farook Hospital Complex (Feroke, Calicut), we provide specialized civil engineering and surveying services across Kerala.
              </p>
              <p>
                Our services focus on planning, designing and executing construction projects with meticulous attention to quality, safety and customer satisfaction. We aim to turn our clients&apos; visions into reality through innovative ideas, skilled workmanship and strong foundations.
              </p>
              <p>
                Our core activities center on two interconnected engineering pillars:{' '}
                <strong>Construction</strong> and <strong>Survey</strong>. Accurate survey data establishes the site&apos;s physical truth, CAD floor plans validate spatial proportions, and disciplined structural execution builds enduring landmarks.
              </p>
            </div>

            <dl className="ks-info-grid-2">
              <div className="ks-info-tile">
                <dt className="ks-info-tile__label">Call &amp; WhatsApp Desk</dt>
                <dd className="ks-info-tile__body">
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="font-numeric ks-info-tile__phone"
                  >
                    {COMPANY_INFO.displayPhone}
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                      COMPANY_INFO.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ks-info-tile__wa"
                  >
                    Chat on WhatsApp ↗
                  </a>
                </dd>
              </div>
              <div className="ks-info-tile">
                <dt className="ks-info-tile__label">Registered Office</dt>
                <dd className="ks-info-tile__body">
                  {`${COMPANY_INFO.address.line1}, ${COMPANY_INFO.address.landmark}, Feroke, Calicut – ${COMPANY_INFO.address.pincode}`}
                </dd>
              </div>
            </dl>
          </div>

          <div className="ks-col-5">
            <figure className="ks-media-frame">
              <picture>
                <source srcSet={heroImg1Webp} type="image/webp" />
                <img
                  src={heroImg1}
                  alt="K S Associates residential elevation and architectural design in Feroke, Calicut"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption className="ks-media-tag">Civil Engineering Practice</figcaption>
            </figure>
          </div>
        </section>

        {/* SECTION 2: Vision, Mission & Core Values */}
        <section
          aria-labelledby="vision-mission-heading"
          className="ks-monograph"
        >
          <div className="ks-split-12 ks-split-12--stretch">
            <figure className="ks-col-5 ks-monograph__visual">
              <picture>
                <source srcSet={constructionRccWebp} type="image/webp" />
                <img
                  src={constructionRccImg}
                  alt="Structural concrete framing and site engineering execution by K S Associates"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption className="ks-monograph__caption">
                <span className="ks-kicker ks-kicker--light ks-kicker--compact">
                  On-Site Discipline
                </span>
                <p className="ks-monograph__caption-text">
                  Approved structural drawings, verified levels, and quality-controlled RCC execution.
                </p>
              </figcaption>
            </figure>

            <div className="ks-col-7 ks-monograph__content">
              <div className="ks-monograph__rows">
                <hgroup className="ks-monograph__head">
                  <span className="ks-kicker ks-kicker--light ks-kicker--compact">
                    Engineering Principles
                  </span>
                  <h2 id="vision-mission-heading" className="ks-heading-lg ks-heading-lg--light">
                    Vision, Mission &amp; Core Values
                  </h2>
                </hgroup>

                <div className="ks-monograph__row ks-monograph__row--first">
                  <div className="ks-monograph__label">
                    <span className="font-numeric ks-monograph__num">01</span>
                    <h3 className="ks-monograph__title">Vision</h3>
                  </div>
                  <p className="ks-monograph__text">
                    To be among Kerala&apos;s most trusted civil engineering and land surveying practices—recognized for structural reliability, clear planning, and enduring landmarks built on strong foundations.
                  </p>
                </div>

                <div className="ks-monograph__row">
                  <div className="ks-monograph__label">
                    <span className="font-numeric ks-monograph__num">02</span>
                    <h3 className="ks-monograph__title">Mission</h3>
                  </div>
                  <p className="ks-monograph__text">
                    Excel in building construction and land surveying by applying practical engineering solutions, verified ground-truth measurements, and skilled workmanship across every stage.
                  </p>
                </div>

                <div className="ks-monograph__row">
                  <div className="ks-monograph__label">
                    <span className="font-numeric ks-monograph__num">03</span>
                    <h3 className="ks-monograph__title">Core Values</h3>
                  </div>
                  <ul className="ks-monograph__list">
                    <li className="ks-monograph__list-item">
                      <Icon name="check-circle" className="ks-icon ks-icon--md ks-icon--gold" />
                      <span>Continuous commitment to structural quality, material discipline, and client value.</span>
                    </li>
                    <li className="ks-monograph__list-item">
                      <Icon name="check-circle" className="ks-icon ks-icon--md ks-icon--gold" />
                      <span>Transparent, ethical, and responsive coordination from initial survey to handover.</span>
                    </li>
                    <li className="ks-monograph__list-item">
                      <Icon name="check-circle" className="ks-icon ks-icon--md ks-icon--gold" />
                      <span>Strict compliance with approved drawings, site safety, and environmental norms.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="ks-monograph__footer">
                <span>{`K S Associates · ${COMPANY_INFO.tagline}`}</span>
                <span className="font-numeric ks-monograph__loc">Feroke · Kozhikode</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Our Approach */}
        <section className="ks-surface-panel" aria-labelledby="approach-heading">
          <hgroup className="ks-section-head__copy">
            <span className="ks-kicker">
              Section <span className="font-numeric">03</span> · Operational Methodology
            </span>
            <h2 id="approach-heading" className="ks-heading-lg">Our Approach</h2>
            <p className="ks-lead">
              How accurate surveying, build-ready CAD planning, and rigorous civil engineering synchronize to minimize construction risks.
            </p>
          </hgroup>

          <ol className="ks-grid-3">
            <li className="ks-pillar-card">
              <span className="ks-index-badge">01</span>
              <h3 className="ks-heading-md">Phase 1: Ground Truth &amp; Survey</h3>
              <p className="ks-body-copy">
                Before architectural lines are finalized, the physical boundaries, levels, setbacks, and contours of the plot are verified. This helps avoid boundary discrepancies and foundation level errors.
              </p>
            </li>

            <li className="ks-pillar-card">
              <span className="ks-index-badge">02</span>
              <h3 className="ks-heading-md">Phase 2: Architectural CAD Planning</h3>
              <p className="ks-body-copy">
                Survey data is translated into true-to-scale CAD floor plans and municipal site layouts. Stakeholders inspect setbacks, room proportions, access roads, and structural grids prior to mobilization.
              </p>
            </li>

            <li className="ks-pillar-card">
              <span className="ks-index-badge">03</span>
              <h3 className="ks-heading-md">Phase 3: Structural Execution</h3>
              <p className="ks-body-copy">
                Execution follows approved structural drawings strictly. Steel reinforcement, formwork tolerances, concrete grades, and curing cycles are systematically monitored to support long-term structural performance.
              </p>
            </li>
          </ol>
        </section>

        {/* SECTION 4: Our Expertise */}
        <section className="ks-split-12" aria-labelledby="expertise-heading">
          <div className="ks-col-6 ks-order-2 ks-order-lg-1 ks-collage-grid">
            <figure className="ks-collage-tile">
              <picture>
                <source srcSet={constructionRccWebp} type="image/webp" />
                <img
                  src={constructionRccImg}
                  alt="RCC structural framework and concrete slab construction in Kozhikode by K S Associates"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
            <figure className="ks-collage-tile">
              <picture>
                <source srcSet={surveyingSiteWebp} type="image/webp" />
                <img
                  src={surveyingSiteImg}
                  alt="Precision land surveying and site boundary measurement in Calicut by K S Associates"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
            <figure className="ks-collage-tile ks-collage-tile--wide">
              <picture>
                <source srcSet={cadDrawingWebp} type="image/webp" />
                <img
                  src={cadDrawingImg}
                  alt="Architectural working CAD floor plans and structural blueprint drafting by K S Associates"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
          </div>

          <div className="ks-col-6 ks-order-1 ks-order-lg-2 ks-stack-md">
            <hgroup className="ks-stack-xs">
              <span className="ks-kicker">
                Section <span className="font-numeric">04</span> · Core Competencies
              </span>
              <h2 id="expertise-heading" className="ks-heading-lg">Our Expertise</h2>
            </hgroup>

            <div className="ks-prose-stack">
              <p>
                Our technical capability spans commercial buildings, multi-family residential apartments, and custom villas across Kozhikode and Malappuram districts.
              </p>
              <ul className="ks-values-list">
                <li className="ks-values-list__item">
                  <Icon name="check-circle" className="ks-icon ks-icon--md ks-icon--gold" />
                  <span>
                    <strong>Reinforced Concrete (RCC) Subcontracts:</strong> Execution of foundations, load-bearing columns, floor beams, and structural slabs for public and institutional buildings.
                  </span>
                </li>
                <li className="ks-values-list__item">
                  <Icon name="check-circle" className="ks-icon ks-icon--md ks-icon--gold" />
                  <span>
                    <strong>Engineering Surveying &amp; Demarcation:</strong> Establishing site boundaries, property dimensions, and coordinate baselines.
                  </span>
                </li>
                <li className="ks-values-list__item">
                  <Icon name="check-circle" className="ks-icon ks-icon--md ks-icon--gold" />
                  <span>
                    <strong>Working CAD Drafting &amp; Site Plans:</strong> Translating site survey measurements into build-ready residential and commercial floor plans and setback drawings.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5 & 6: Our Commitment & Our Work Philosophy */}
        <section className="ks-grid-2" aria-label="Quality Standards and Work Philosophy">
          <article className="ks-ivory-card">
            <span className="ks-kicker">
              Section <span className="font-numeric">05</span> · Quality Standards
            </span>
            <h2 className="ks-heading-md">Our Commitment</h2>
            <div className="ks-prose-stack">
              <p>
                At K S Associates, our commitment is centered on transparency, build quality, and structural accountability. We follow standard site testing and quality-control practices with disciplined material oversight.
              </p>
              <p>
                We work diligently so that drawings delivered are practical to build, site dimensions are carefully checked, and structural concrete members adhere to approved architectural specifications and project milestones.
              </p>
            </div>
          </article>

          <article className="ks-ivory-card">
            <span className="ks-kicker">
              Section <span className="font-numeric">06</span> · Ethos
            </span>
            <h2 className="ks-heading-md">Our Work Philosophy</h2>
            <div className="ks-prose-stack">
              <blockquote>
                <strong>
                  &ldquo;A building is only as reliable as the foundation beneath it and the planning behind it.&rdquo;
                </strong>
              </blockquote>
              <p>
                We believe that sound architecture is a careful synthesis of site context, structural principles, and craftsmanship. By maintaining focus across our two core services—Construction and Survey—we help clients build enduring, functional structures.
              </p>
            </div>
          </article>
        </section>
      </div>

      {/* CERTIFICATES & AWARDS SHOWCASE */}
      <div className="ks-about-credentials">
        <CertificatesAwardsSection
          onOpenContactModal={onOpenContactModal}
          bgClass="ks-section--white"
        />
      </div>

      {/* CLIENTS ROSTER SHOWCASE */}
      <ClientsSection
        variant="compact"
        onOpenProjectModal={onOpenProjectModal}
        onOpenContactModal={onOpenContactModal}
        bgClass="ks-section--ivory"
      />

      {/* CTA Banner */}
      <div className="corporate-container">
        <section className="ks-cta-banner ks-cta-banner--top-gap" aria-labelledby="about-cta-heading">
          <div className="ks-section-head__copy">
            <h2 id="about-cta-heading" className="ks-heading-lg ks-heading-lg--light">
              Ready to Discuss Your Project with Our Engineers?
            </h2>
            <p className="ks-lead ks-lead--light">
              Get in touch for construction subcontracts, land boundary surveying, or residential and commercial building works.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenContactModal()}
            className="ks-btn ks-btn--gold"
          >
            Request Consultation
          </button>
        </section>
      </div>
    </div>
  );
};
