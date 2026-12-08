/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Client Roster & Project Partnerships Showcase
 */

import React, { useMemo, useState } from 'react';
import { CLIENTS, PROJECTS, ClientItem, ProjectItem } from '../data/company';
import { ServiceCategory } from '../types/app';
import { Icon } from './Icon';
import clientHandoverImg from '@/src/assets/images/client_site_handover_1796557233076.jpg';
import clientHandoverWebp from '@/src/assets/optimized/client_site_handover.webp';

interface ClientsSectionProps {
  onOpenProjectModal?: (project: ProjectItem) => void;
  onOpenContactModal?: (service?: ServiceCategory) => void;
  variant?: 'default' | 'compact';
  bgClass?: string;
}

type SectorFilter = 'all' | ClientItem['sector'];

const SECTOR_TABS: ReadonlyArray<{ id: SectorFilter; label: string }> = [
  { id: 'all', label: 'All Clients' },
  { id: 'EPC & Institutional', label: 'EPC & Institutional' },
  { id: 'Commercial', label: 'Commercial' },
  { id: 'Infrastructure & Survey', label: 'Infrastructure & Survey' },
  { id: 'Residential & Villas', label: 'Residential & Villas' },
];

const SERVICE_MAP: Record<ClientItem['serviceLine'], ServiceCategory | undefined> = {
  Construction: 'Construction',
  Survey: 'Survey',
  Integrated: undefined,
};

export const ClientsSection: React.FC<ClientsSectionProps> = ({
  onOpenProjectModal,
  onOpenContactModal,
  variant = 'default',
  bgClass = 'ks-section--white',
}) => {
  const [activeSector, setActiveSector] = useState<SectorFilter>('all');
  const [imageFailed, setImageFailed] = useState(false);

  const filteredClients = useMemo(() => {
    if (activeSector === 'all') return CLIENTS;
    return CLIENTS.filter((client) => client.sector === activeSector);
  }, [activeSector]);

  const findLinkedProject = (projectId?: string): ProjectItem | undefined => {
    if (!projectId) return undefined;
    return PROJECTS.find((p) => p.id === projectId);
  };

  const isWhiteSection = bgClass === 'bg-white' || bgClass === 'ks-section--white';

  return (
    <section
      id="clients-section"
      aria-labelledby="clients-heading"
      className={`ks-section ${isWhiteSection ? 'ks-section--white' : 'ks-section--ivory'}`}
    >
      <div className="corporate-container ks-stack">
        {variant === 'default' ? (
          <div className="ks-split-12 ks-split-12--stretch">
            <div className="ks-col-6 ks-stack">
              <hgroup className="ks-section-head__copy">
                <span className="ks-kicker">Client Roster &amp; Engagements</span>
                <h2 id="clients-heading" className="ks-heading-lg">
                  Trusted by Institutional, Commercial &amp; Residential Clients
                </h2>
                <p className="ks-lead">
                  From EPC structural subcontracts on public infrastructure and 350 km highway route surveys to custom villas and commercial complexes across Kerala, our engineering desk partners directly with clients from ground survey to handover.
                </p>
              </hgroup>

              <dl className="ks-stats-row">
                <div>
                  <dd className="font-numeric ks-stat-val">{`${CLIENTS.length}+`}</dd>
                  <dt className="ks-card__note">Featured Client Records</dt>
                </div>
                <div>
                  <dd className="font-numeric ks-stat-val">350 km</dd>
                  <dt className="ks-card__note">Survey Corridor Scope</dt>
                </div>
                <div>
                  <dd className="font-numeric ks-stat-val">10+ yrs</dd>
                  <dt className="ks-card__note">Engineering Practice</dt>
                </div>
              </dl>
            </div>

            <div className="ks-col-6">
              <figure className="ks-media-frame ks-media-frame--tall">
                {imageFailed ? (
                  <div className="ks-media-fallback">
                    <Icon name="compass" className="ks-icon ks-icon--xl ks-icon--gold" />
                    <p className="ks-leader__name">Direct Client &amp; Engineering Coordination</p>
                    <p className="ks-leader__bio">
                      Site review, floor plan validation, and RCC execution oversight across Kozhikode and Malappuram.
                    </p>
                  </div>
                ) : (
                  <picture>
                    <source srcSet={clientHandoverWebp} type="image/webp" />
                    <img
                      src={clientHandoverImg}
                      alt="K S Associates civil engineers reviewing architectural floor plans and structural layouts with building clients on site"
                      width={1376}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="ks-card__img"
                    />
                  </picture>
                )}
                <figcaption className="ks-caption-scrim">
                  <span>On-Site Client Consultation · Feroke, Kozhikode &amp; Malappuram</span>
                </figcaption>
              </figure>
            </div>
          </div>
        ) : (
          <div className="ks-section-head">
            <hgroup className="ks-section-head__copy">
              <span className="ks-kicker">Client Roster &amp; Engagements</span>
              <h2 id="clients-heading" className="ks-heading-lg">
                Client Names &amp; Project Details
              </h2>
              <p className="ks-lead">
                Verified institutional contractors, commercial developers, infrastructure partners, and residential clients served by K S Associates.
              </p>
            </hgroup>
          </div>
        )}

        <div
          role="group"
          aria-label="Filter clients by sector"
          className={`ks-tab-bar ${isWhiteSection ? 'ks-tab-bar--ivory' : ''}`}
        >
          {SECTOR_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? CLIENTS.length
                : CLIENTS.filter((c) => c.sector === tab.id).length;
            const isActive = activeSector === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveSector(tab.id)}
                className={`ks-tab-btn ${isActive ? 'ks-tab-btn--active' : ''}`}
              >
                <span>{tab.label}</span>
                <span className="ks-tab-count">{`(${count})`}</span>
              </button>
            );
          })}
        </div>

        <div className="ks-showcase-viewport" aria-label="Client roster showcase">
          <div className="ks-showcase-track">
            {filteredClients.map((client, itemIdx) => {
              const linkedProject = findLinkedProject(client.linkedProjectId);
              const displayIndex = String(itemIdx + 1).padStart(2, '0');
              return (
                <article
                  key={client.id}
                  className={`ks-card ks-showcase-card ${isWhiteSection ? 'ks-card--ivory' : ''}`}
                >
                  <div className="ks-card__body">
                    <div className="ks-card__head-row">
                      <span className="ks-card__type">
                        <strong className="font-numeric ks-card__num">{`${displayIndex} `}</strong>
                        {client.sector}
                      </span>
                      <span className="ks-card__note">{client.status}</span>
                    </div>

                    <h3 className="ks-card__title ks-clamp-2">{client.clientName}</h3>

                    <p className="ks-card__meta">
                      <span className="ks-card__loc">
                        <Icon name="user-check" className="ks-icon ks-icon--accent" />
                        {client.contactPerson}
                      </span>
                      <span className="ks-card__loc">
                        <Icon name="map-pin" className="ks-icon ks-icon--accent" />
                        {client.location}
                      </span>
                    </p>

                    <div className="ks-client-scope-box">
                      <p className="ks-client-scope-box__title">
                        <Icon name="building" className="ks-icon ks-icon--gold" />
                        <span className="ks-truncate">{client.projectTitle}</span>
                      </p>
                      <p className="font-numeric ks-client-scope-box__metric ks-truncate">
                        {client.deliverableMetric}
                      </p>
                    </div>

                    <p className="ks-body-copy ks-clamp-2">{client.details}</p>
                  </div>

                  <div className="ks-card__footer">
                    {linkedProject && onOpenProjectModal ? (
                      <button
                        type="button"
                        onClick={() => onOpenProjectModal(linkedProject)}
                        className="ks-link-action"
                      >
                        <span>Inspect Drawings</span>
                        <Icon name="arrow-right" />
                      </button>
                    ) : (
                      <span className="ks-card__note">Client Record</span>
                    )}

                    {onOpenContactModal && (
                      <button
                        type="button"
                        onClick={() => onOpenContactModal(SERVICE_MAP[client.serviceLine])}
                        className="ks-link-action ks-link-action--gold"
                      >
                        <span>Enquire</span>
                        <Icon name="arrow-up-right" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
