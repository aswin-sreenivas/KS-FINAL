/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Core Engineering Services
 */

import React, { useEffect } from 'react';
import { COMPANY_INFO, CREDENTIALS_DATA, ProjectItem } from '../data/company';
import { PageRoute, ServiceCategory } from '../types/app';
import constructionRccImg from '@/src/assets/images/ks_construction_rcc_1793621557021.jpg';
import surveyingSiteImg from '@/src/assets/images/ks_surveying_site_1793621570744.jpg';
import constructionRccWebp from '@/src/assets/optimized/ks_construction_rcc.webp';
import surveyingSiteWebp from '@/src/assets/optimized/ks_surveying_site.webp';
import { Icon } from '../components/Icon';

interface ServicesProps {
  onNavigate: (page: PageRoute, hashSection?: string) => void;
  onOpenContactModal: (service?: ServiceCategory) => void;
  onOpenProjectModal?: (project: ProjectItem) => void;
}

const CONSTRUCTION_CAPABILITIES = [
  'RCC Foundations & Substructure Footings',
  'Engineered Concrete Column Framing',
  'Cast-in-Place Beams & Floor Slabs',
  'Structural Drawing Execution Compliance',
  'Bar Bending & Steel Reinforcement Supervision',
  'Quality Concrete Curing & Testing Control',
] as const;

const SURVEY_DISCIPLINES = [
  'Digital Land Survey (Topographical & Contour)',
  'Road & Route Survey (DPR, Feasibility & Pipeline)',
  'Satellite & Aerial Survey (GPS & MoEF Docs)',
  'Setting Out (Pile, Column, Plot & Vertical)',
  'Earth Cutting, Filling & Quantity Calculation',
  'As-Built Building Documentation & PMC Layout',
] as const;

const SURVEY_SCOPE_GROUPS = [
  {
    title: 'Digital Land Survey',
    items: [
      'Topographical Survey & Contour Mapping',
      'Plot Boundary & Perimeter Surveys',
      'GPS-Based Precision Surveying',
    ],
  },
  {
    title: 'Road & Route Surveys',
    items: [
      'Highway / Road Surveys & Quantity Estimation',
      'DPR Preparation & Project Feasibility Studies',
      'Canal & Pipeline Route Surveys',
    ],
  },
  {
    title: 'Satellite & Aerial Surveys',
    items: [
      'Aerial Survey & GPS Control Point Marking',
      'Locating Site on Google Maps',
      'MoEF Clearance Documentation (Quarry & Site)',
    ],
  },
  {
    title: 'Setting Out & Documentation',
    items: [
      'Pile Point, Column Points & Plot Points Marking',
      'Vertical Checking & Vertical Points Setting Out',
      'As-Built Building Documentation',
    ],
  },
  {
    title: 'Earthwork & Specialized Surveys',
    items: [
      'Earth Cutting, Filling & Quantity Calculation',
      'Underwater Bathymetric Surveys',
    ],
  },
  {
    title: 'Land Development, PMC & Training',
    items: [
      'Plot Layout Designing & Estimation',
      'Site Supervision & Development Coordination',
      'Total Station & DGPS Survey Training',
    ],
  },
] as const;

export const Services: React.FC<ServicesProps> = ({
  onNavigate,
  onOpenContactModal,
}) => {
  // Smooth scroll to anchor when landing on /services/#construction or #survey
  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, '');
    if (!hashId) return;

    const target = document.getElementById(hashId);
    if (target) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  return (
    <div className="ks-page-wrap">
      <section className="ks-page-header" aria-labelledby="services-hero-heading">
        <div className="corporate-container">
          <hgroup className="ks-page-header__inner">
            <span className="ks-kicker ks-kicker--light">Multidisciplinary Engineering Practice</span>
            <h1 id="services-hero-heading" className="ks-page-header__title">
              Our Core Services
            </h1>
            <p className="ks-page-header__desc">
              Two synchronized disciplines providing end-to-end technical clarity: structural building construction and precision land surveying.
            </p>
          </hgroup>
        </div>
      </section>

      <div className="corporate-container ks-stack-xl">
        {/* ===================== SERVICE 01: CONSTRUCTION ===================== */}
        <section
          id="construction"
          aria-labelledby="construction-service-heading"
          className="ks-service-section"
        >
          <div className="ks-service-badge-row">
            <span className="ks-index-badge">01</span>
            <span className="ks-kicker">
              Primary Service <span className="font-numeric">01</span> · Civil &amp; Structural
            </span>
          </div>

          <div className="ks-split-12">
            <div className="ks-col-6 ks-stack-md">
              <h2 id="construction-service-heading" className="ks-heading-lg">
                Construction Solutions
              </h2>

              <blockquote className="ks-service-quote">
                &ldquo;From structural execution to building construction, K S Associates focuses on planned execution, engineering standards and quality-oriented construction work.&rdquo;
              </blockquote>

              <p className="ks-lead">
                We handle comprehensive civil construction works with an unwavering focus on structural stability. The firm has documented subcontract experience covering RCC foundations, column placement, beam alignment, and suspended slab casting on public infrastructure in Kerala.
              </p>

              <div className="ks-stack-xs">
                <span className="ks-sublist-title">Structural &amp; Civil Capabilities:</span>
                <ul className="ks-checklist-grid">
                  {CONSTRUCTION_CAPABILITIES.map((item) => (
                    <li key={item} className="ks-checklist-item">
                      <Icon name="check-circle" className="ks-icon ks-icon--gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ks-subcontract-box">
                <div className="ks-subcontract-box__title">
                  <Icon name="shield-check" className="ks-icon ks-icon--md ks-icon--gold" />
                  <span>Documented Structural Subcontract</span>
                </div>
                <p>
                  {`Subcontract structural execution on the "${CREDENTIALS_DATA.certificate.project}" (certificate issued by ${CREDENTIALS_DATA.certificate.issuer}, an ISO 9001:2015 certified firm).`}
                </p>
              </div>

              <div className="ks-inline-actions">
                <button
                  type="button"
                  onClick={() => onOpenContactModal('Construction')}
                  className="ks-btn ks-btn--olive"
                >
                  Enquire for Construction Works
                  <Icon name="arrow-right" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="ks-btn ks-btn--subtle"
                >
                  View Structural Projects
                </button>
              </div>
            </div>

            <div className="ks-col-6">
              <figure className="ks-media-frame ks-media-frame--16-10">
                <picture>
                  <source srcSet={constructionRccWebp} type="image/webp" />
                  <img
                    src={constructionRccImg}
                    alt="RCC structural framework and building construction execution in Kozhikode by K S Associates"
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <figcaption className="ks-media-tag ks-media-tag--left-light">
                  RCC Framework · Formwork &amp; Column Execution
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ===================== SERVICE 02: SURVEY ===================== */}
        <section
          id="survey"
          aria-labelledby="survey-service-heading"
          className="ks-service-section ks-service-section--divided"
        >
          <div className="ks-service-badge-row">
            <span className="ks-index-badge">02</span>
            <span className="ks-kicker">
              Primary Service <span className="font-numeric">02</span> · Land Survey &amp; Baselines
            </span>
          </div>

          <div className="ks-split-12">
            <div className="ks-col-6 ks-order-2 ks-order-lg-1">
              <figure className="ks-media-frame ks-media-frame--16-10">
                <picture>
                  <source srcSet={surveyingSiteWebp} type="image/webp" />
                  <img
                    src={surveyingSiteImg}
                    alt="Land surveying and boundary demarcation in Calicut by K S Associates"
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <figcaption className="ks-media-tag ks-media-tag--left-light">
                  Site Measurement &amp; Topographic Baselines
                </figcaption>
              </figure>
            </div>

            <div className="ks-col-6 ks-order-1 ks-order-lg-2 ks-stack-md">
              <h2 id="survey-service-heading" className="ks-heading-lg">
                Surveying Services
              </h2>

              <blockquote className="ks-service-quote">
                &ldquo;Accurate surveying and site measurements form an essential foundation for informed planning and development.&rdquo;
              </blockquote>

              <p className="ks-lead">
                Before architects place a room or civil engineers begin site work, the physical terrain and boundaries must be established without ambiguity. Using Total Station, DGPS, aerial, and satellite workflows, our surveying operations cover topographical and contour mapping, road and route surveys, pile and column setting-out, earthwork quantity calculation, as-built documentation, and land development layouts across Kerala.
              </p>

              <div className="ks-stack-xs">
                <span className="ks-sublist-title">Core Survey Disciplines:</span>
                <ul className="ks-checklist-grid">
                  {SURVEY_DISCIPLINES.map((item) => (
                    <li key={item} className="ks-checklist-item">
                      <Icon name="check-circle" className="ks-icon ks-icon--gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ks-inline-actions">
                <button
                  type="button"
                  onClick={() => onOpenContactModal('Survey')}
                  className="ks-btn ks-btn--olive"
                >
                  Enquire for Surveying
                  <Icon name="arrow-right" />
                </button>
                <a href={`tel:${COMPANY_INFO.phone}`} className="ks-btn ks-btn--subtle">
                  <Icon name="phone" className="ks-icon ks-icon--gold" />
                  <span>
                    Call: <strong className="font-numeric">{COMPANY_INFO.displayPhone}</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Comprehensive Surveying, Mapping & Land Development Scope Grid */}
          <div className="ks-scope-matrix">
            <span className="ks-sublist-title">
              Surveying, Mapping &amp; Land Development Capabilities:
            </span>
            <div className="ks-grid-3">
              {SURVEY_SCOPE_GROUPS.map((group) => (
                <article key={group.title} className="ks-scope-card">
                  <h3 className="ks-scope-card__title">{group.title}</h3>
                  <ul className="ks-scope-card__list">
                    {group.items.map((item) => (
                      <li key={item}>{`• ${item}`}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
