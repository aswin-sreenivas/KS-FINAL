/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Architectural Project Archive & Portfolio
 */

import React, { useState, useMemo } from 'react';
import { PROJECTS, CREDENTIALS_DATA, ProjectItem } from '../data/company';
import { PageRoute } from '../types/app';
import { Icon } from '../components/Icon';

interface ProjectsProps {
  onOpenProjectModal: (project: ProjectItem) => void;
  onOpenContactModal: () => void;
  onNavigate?: (page: PageRoute, hashSection?: string) => void;
}

type CategoryFilter = 'all' | 'commercial' | 'residential' | 'construction' | 'survey';
type StatusFilter = 'all' | 'Ongoing' | 'Upcoming' | 'Completed' | 'Proposed';

const CATEGORY_TABS: ReadonlyArray<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'residential', label: 'Residential & Villas' },
  { id: 'construction', label: 'EPC & Construction' },
  { id: 'survey', label: 'Road & Site Surveys' },
];

const STATUS_DOT_CLASS: Record<ProjectItem['status'], string> = {
  Completed: 'ks-status-dot ks-status-dot--completed',
  Ongoing: 'ks-status-dot ks-status-dot--ongoing',
  Upcoming: 'ks-status-dot ks-status-dot--upcoming',
  Proposed: 'ks-status-dot',
};

export const Projects: React.FC<ProjectsProps> = ({
  onOpenProjectModal,
  onOpenContactModal,
  onNavigate,
}) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((proj) => {
      let matchesCategory = true;
      if (activeFilter === 'commercial') {
        matchesCategory = proj.projectType === 'Commercial Building';
      } else if (activeFilter === 'residential') {
        matchesCategory =
          proj.projectType === 'Residential Building' ||
          proj.projectType === 'Apartment Building' ||
          proj.projectType === 'Villa Project';
      } else if (activeFilter === 'construction') {
        matchesCategory = proj.category === 'construction';
      } else if (activeFilter === 'survey') {
        matchesCategory = proj.category === 'survey';
      }

      const matchesStatus = statusFilter === 'all' || proj.status === statusFilter;
      return matchesCategory && matchesStatus;
    });
  }, [activeFilter, statusFilter]);

  return (
    <div className="ks-page-wrap">
      <section
        className="ks-page-header ks-page-header--compact-gap"
        aria-labelledby="projects-hero-heading"
      >
        <div className="corporate-container">
          <hgroup className="ks-page-header__inner">
            <span className="ks-kicker ks-kicker--light">Architectural Drawings &amp; Civil Works</span>
            <h1 id="projects-hero-heading" className="ks-page-header__title">
              Projects &amp; Portfolio
            </h1>
            <p className="ks-page-header__desc">
              Explore our commercial developments, residential villas, land surveying assignments, and documented civil subcontract works.
            </p>
          </hgroup>
        </div>
      </section>

      <div className="corporate-container ks-stack">
        {/* Interactive Filter Bars */}
        <div className="ks-filter-toolbar">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="ks-tab-bar"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`ks-tab-btn ${isActive ? 'ks-tab-btn--active' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="ks-status-filter">
            <span className="ks-status-filter__label">Status:</span>
            <div
              role="group"
              aria-label="Filter projects by status"
              className="ks-status-pills"
            >
              {(['all', 'Ongoing', 'Upcoming', 'Completed', 'Proposed'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={statusFilter === status}
                  onClick={() => setStatusFilter(status)}
                  className={`ks-status-btn ${
                    statusFilter === status ? 'ks-status-btn--active' : ''
                  }`}
                >
                  {status === 'all' ? (
                    <>
                      All (<span className="font-numeric">{PROJECTS.length}</span>)
                    </>
                  ) : (
                    status
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Portfolio Grid or Empty Filter State */}
        {filteredProjects.length === 0 ? (
          <div className="ks-empty-state">
            <p className="ks-heading-md">
              No projects match the selected category and status combination.
            </p>
            <p className="ks-body-copy">
              Reset filters to inspect all architectural proposals and documented projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setStatusFilter('all');
              }}
              className="ks-btn ks-btn--olive"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="ks-grid-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="ks-card ks-interactive-card"
              >
                <div>
                  {project.hasBlueprintPlaceholder ? (
                    <div className="ks-blueprint-card-media">
                      <div className="ks-blueprint-card-media__inner">
                        <div className="ks-blueprint-card-media__icon">
                          <Icon name="compass" className="ks-icon ks-icon--lg" />
                        </div>
                        <span className="ks-blueprint-card-media__label">
                          Plans available on request
                        </span>
                      </div>

                      <div className="ks-card__badge">
                        <span className="ks-status-dot" aria-hidden="true" />
                        <span>{project.status}</span>
                      </div>
                    </div>
                  ) : (
                    <figure className="ks-card__media">
                      <picture>
                        {project.thumbnailWebp && (
                          <source srcSet={project.thumbnailWebp} type="image/webp" />
                        )}
                        <img
                          src={project.image}
                          alt={`${project.title} in ${project.location} — ${project.projectType} exterior elevation`}
                          width={1280}
                          height={778}
                          loading="lazy"
                          decoding="async"
                          className="ks-card__img"
                        />
                      </picture>

                      <figcaption className="ks-card__badge">
                        <span className={STATUS_DOT_CLASS[project.status]} aria-hidden="true" />
                        <span>{project.status}</span>
                      </figcaption>

                      <div className="ks-card-hover-overlay" aria-hidden="true">
                        <span className="ks-card-hover-pill">
                          <Icon name="eye" />
                          <span>Inspect Details</span>
                        </span>
                      </div>
                    </figure>
                  )}

                  <div className="ks-card__body">
                    <p className="ks-card__meta">
                      <span className="ks-card__type">{project.projectType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="ks-card__loc">
                        <Icon name="map-pin" className="ks-icon ks-icon--gold" />
                        <span className="ks-truncate">{project.location}</span>
                      </span>
                    </p>

                    <h2 className="ks-card__title">{project.title}</h2>

                    <p className="ks-card__client">
                      <Icon name="user-check" className="ks-icon ks-icon--accent" />
                      <span>{project.client.name}</span>
                      <span aria-hidden="true">·</span>
                      <span className="ks-card__note">{project.client.sector}</span>
                    </p>

                    <p className="ks-body-copy ks-clamp-3">{project.description}</p>
                  </div>
                </div>

                <div className="ks-card__footer">
                  {project.hasBlueprintPlaceholder ? (
                    <span className="ks-card__note">Plans available on request</span>
                  ) : project.totalArea ? (
                    <span className="font-numeric ks-card__note">
                      Built-up: <strong className="ks-card__num">{project.totalArea}</strong>
                    </span>
                  ) : (
                    <span className="ks-card__note">
                      {project.category === 'construction'
                        ? 'EPC / Structural Subcontract'
                        : project.category === 'survey'
                          ? 'Road Survey & Works'
                          : 'Architectural Study'}
                    </span>
                  )}

                  {project.hasBlueprintPlaceholder ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onOpenProjectModal(project)}
                        className="ks-sr-only ks-stretched-trigger"
                      >
                        {`Inspect drawings for ${project.title}`}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (onNavigate) {
                            onNavigate('contact');
                          } else {
                            onOpenContactModal();
                          }
                        }}
                        className="ks-link-action ks-link-action--front"
                      >
                        Request Plans
                        <Icon name="arrow-right" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenProjectModal(project)}
                      className="ks-link-action ks-stretched-trigger"
                    >
                      View Details
                      <Icon name="arrow-right" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <section className="ks-cert-callout" aria-labelledby="projects-cert-heading">
          <div className="ks-section-head__copy">
            <span className="ks-kicker ks-kicker--inline">
              <Icon name="shield-check" className="ks-icon ks-icon--md ks-icon--gold" />
              Documented Subcontract Certification
            </span>
            <h2 id="projects-cert-heading" className="ks-heading-md">
              Government ITI Building SC Development, Tuneri
            </h2>
            <p className="ks-body-copy">
              {`Certificate dated ${CREDENTIALS_DATA.certificate.issueDate} issued by ${CREDENTIALS_DATA.certificate.issuer} records K S Associates' subcontract execution of RCC foundations, columns, beams, and slabs in compliance with approved drawings.`}
            </p>
          </div>
          <button type="button" onClick={onOpenContactModal} className="ks-btn ks-btn--olive">
            Enquire for Subcontracts
          </button>
        </section>
      </div>
    </div>
  );
};
