/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Architectural Project Detail & Lightbox Modal
 */

import React, { useState, useEffect, useId, useRef } from 'react';
import { ProjectItem } from '../data/company';
import { getRoutePath } from '../types/app';
import { useDialogBehavior } from '../hooks/useDialogBehavior';
import { Icon } from './Icon';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigateNext?: () => void;
  onNavigatePrev?: () => void;
  onEnquireProject?: (project: ProjectItem) => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  project,
  onClose,
  onNavigateNext,
  onNavigatePrev,
  onEnquireProject,
}) => {
  const [selectedDrawingIndex, setSelectedDrawingIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imageError, setImageError] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useDialogBehavior(Boolean(project), onClose, modalRef);

  useEffect(() => {
    setSelectedDrawingIndex(0);
    setZoomLevel(1);
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleArrowKeys = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' && onNavigateNext) {
        event.preventDefault();
        onNavigateNext();
      } else if (event.key === 'ArrowLeft' && onNavigatePrev) {
        event.preventDefault();
        onNavigatePrev();
      }
    };

    document.addEventListener('keydown', handleArrowKeys);
    return () => document.removeEventListener('keydown', handleArrowKeys);
  }, [project, onNavigateNext, onNavigatePrev]);

  if (!project) return null;

  const isBlueprintPlaceholder = Boolean(project.hasBlueprintPlaceholder);

  const drawingsList =
    project.drawings && project.drawings.length > 0
      ? project.drawings
      : [
          { label: 'Architectural Elevation', type: 'exterior' as const, image: project.image },
          ...(project.cadDrawing
            ? [{ label: 'Working Drawing / CAD', type: 'floorplan' as const, image: project.cadDrawing }]
            : []),
        ];

  const safeIndex = Math.min(selectedDrawingIndex, Math.max(drawingsList.length - 1, 0));
  const currentDrawing = drawingsList[safeIndex] || drawingsList[0];

  const handleZoomIn = () => setZoomLevel((prev) => Number(Math.min(prev + 0.3, 2.5).toFixed(2)));
  const handleZoomOut = () => setZoomLevel((prev) => Number(Math.max(prev - 0.3, 0.8).toFixed(2)));
  const handleResetZoom = () => setZoomLevel(1);

  const handleEnquireClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onEnquireProject) {
      event.preventDefault();
      onEnquireProject(project);
    }
  };

  return (
    <div onClick={onClose} className="ks-modal-backdrop">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="ks-modal-panel ks-modal-panel--xl"
      >
        <header className="ks-modal-header">
          <div className="ks-modal-header__meta">
            <span className="ks-modal-header__tag">Project Specification</span>
            <span aria-hidden="true">|</span>
            <span>
              {'Status: '}
              <strong>{project.status}</strong>
            </span>
          </div>

          <div className="ks-lightbox-nav">
            {onNavigatePrev && (
              <button
                type="button"
                onClick={onNavigatePrev}
                className="ks-icon-btn"
                title="Previous Project"
                aria-label="Previous Project"
              >
                <Icon name="chevron-left" className="ks-icon ks-icon--lg" />
              </button>
            )}
            {onNavigateNext && (
              <button
                type="button"
                onClick={onNavigateNext}
                className="ks-icon-btn"
                title="Next Project"
                aria-label="Next Project"
              >
                <Icon name="chevron-right" className="ks-icon ks-icon--lg" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ks-icon-btn"
              title="Close Modal"
              aria-label="Close project modal"
            >
              <Icon name="x" className="ks-icon ks-icon--lg" />
            </button>
          </div>
        </header>

        <div className="ks-modal-body">
          {isBlueprintPlaceholder ? (
            <div className="ks-blueprint-placeholder">
              <div className="ks-blueprint-placeholder__inner">
                <div className="ks-blueprint-placeholder__icon">
                  <Icon name="compass" className="ks-icon ks-icon--xl" />
                </div>
                <div className="ks-stack-sm">
                  <span className="ks-kicker ks-kicker--light ks-kicker--compact">
                    Architectural Drawing Set
                  </span>
                  <h4 className="ks-heading-lg ks-heading-lg--light">Plans available on request</h4>
                  <p className="ks-lead ks-lead--light">
                    Ground floor, upper floor, and room dimensional sheets for this Ponnani residential layout can be reviewed by contacting our engineering desk.
                  </p>
                </div>
                <a
                  href={getRoutePath('contact')}
                  onClick={handleEnquireClick}
                  className="ks-btn ks-btn--gold"
                >
                  <span>Request Plans</span>
                  <Icon name="arrow-right" />
                </a>
              </div>
            </div>
          ) : (
            <div className="ks-stack-sm">
              {drawingsList.length > 1 && (
                <div role="tablist" aria-label="Project drawing sheets" className="ks-lightbox-tabs">
                  <span className="ks-card__note">Views:</span>
                  {drawingsList.map((d, idx) => (
                    <button
                      key={`${project.id}-${d.label}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={safeIndex === idx}
                      onClick={() => {
                        setSelectedDrawingIndex(idx);
                        setZoomLevel(1);
                        setImageError(false);
                      }}
                      className={`ks-lightbox-tab ${safeIndex === idx ? 'ks-lightbox-tab--active' : ''}`}
                    >
                      <Icon name="layers" className="ks-icon" />
                      <span>{d.label}</span>
                    </button>
                  ))}
                </div>
              )}

              <figure className="ks-lightbox-stage">
                <div className="ks-lightbox-scroll">
                  {imageError || !currentDrawing?.image ? (
                    <div className="ks-media-fallback">
                      <Icon name="image-off" className="ks-icon ks-icon--xl ks-icon--gold" />
                      <p className="ks-heading-md">Drawing Sheet Unavailable</p>
                      <p className="ks-card__note">
                        Please switch to another sheet or contact our office for full CAD documentation.
                      </p>
                    </div>
                  ) : (
                    <img
                      src={currentDrawing.image}
                      alt={`${project.title} in ${project.location} — ${currentDrawing.label}`}
                      width={1280}
                      height={778}
                      decoding="async"
                      onError={() => setImageError(true)}
                      style={
                        zoomLevel === 1
                          ? undefined
                          : {
                              width: `${Math.round(zoomLevel * 100)}%`,
                              maxWidth: 'none',
                              maxHeight: zoomLevel > 1 ? 'none' : '50vh',
                            }
                      }
                      className={`ks-lightbox-img ${zoomLevel === 1 ? 'ks-lightbox-img--fit' : ''}`.trim()}
                    />
                  )}
                </div>

                <div className="ks-lightbox-zoom-bar">
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    className="ks-lightbox-zoom-btn"
                    title="Zoom In"
                    aria-label="Zoom In"
                  >
                    <Icon name="zoom-in" className="ks-icon ks-icon--md" />
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    className="ks-lightbox-zoom-btn"
                    title="Zoom Out"
                    aria-label="Zoom Out"
                  >
                    <Icon name="zoom-out" className="ks-icon ks-icon--md" />
                  </button>
                  {zoomLevel !== 1 && (
                    <button
                      type="button"
                      onClick={handleResetZoom}
                      className="ks-lightbox-zoom-btn"
                      title="Reset Zoom"
                      aria-label="Reset Zoom"
                    >
                      <Icon name="rotate-ccw" className="ks-icon" />
                    </button>
                  )}
                  <span className="font-numeric ks-lightbox-zoom-pct">
                    {`${Math.round(zoomLevel * 100)}%`}
                  </span>
                </div>
              </figure>

              <div className="ks-lightbox-caption">
                <strong>{currentDrawing.caption || currentDrawing.label}</strong>
                <span className="ks-card__note">
                  {`Sheet ${safeIndex + 1} of ${drawingsList.length} · Ref: ${project.id.toUpperCase()}`}
                </span>
              </div>
            </div>
          )}

          <div className="ks-split-12">
            <div className="ks-col-8 ks-stack-sm">
              <div>
                <p className="ks-card__meta">
                  <span className="ks-card__type">{project.projectType}</span>
                  <span aria-hidden="true">·</span>
                  <span className="ks-card__loc">
                    <Icon name="map-pin" className="ks-icon ks-icon--gold" />
                    {project.location}
                  </span>
                </p>
                <h3 id={titleId} className="ks-heading-lg">
                  {project.title}
                </h3>
              </div>

              <p className="ks-lead">{project.description}</p>

              {project.subcontractDetails && (
                <div className="ks-subcontract-box">
                  <div className="ks-subcontract-box__title">
                    <Icon name="check-circle" className="ks-icon ks-icon--md ks-icon--gold" />
                    <span>Documented Subcontract Certification</span>
                  </div>
                  <p>{project.subcontractDetails.mainContractorNotes}</p>
                  <p className="ks-card__note">
                    {`Issuing Authority: ${project.subcontractDetails.certifyingAuthority} · Date of Issue: ${project.subcontractDetails.certificationDate}`}
                  </p>
                </div>
              )}
            </div>

            <aside className="ks-col-4 ks-lightbox-sidebar" aria-label="Project Specifications">
              <div>
                <h4 className="ks-lightbox-section-title">
                  <Icon name="user-check" className="ks-icon ks-icon--gold" />
                  <span>Client Details</span>
                </h4>
                <div className="ks-stack-sm">
                  <strong>{project.client.name}</strong>
                  {project.client.contactPerson && (
                    <span className="ks-body-copy">{project.client.contactPerson}</span>
                  )}
                  <span className="ks-record-accent">{project.client.sector}</span>
                  <p className="ks-card__note">{project.client.engagementScope}</p>
                </div>
              </div>

              {project.areaDetails && project.areaDetails.length > 0 && (
                <div>
                  <h4 className="ks-lightbox-section-title">Floor Area Specifications</h4>
                  <dl>
                    {project.areaDetails.map((item, idx) => (
                      <div key={idx} className="ks-spec-row">
                        <dt className="ks-card__note">{`${item.label}:`}</dt>
                        <dd className="font-numeric">{item.area}</dd>
                      </div>
                    ))}
                    {project.totalArea && (
                      <div className="ks-spec-row ks-spec-row--total">
                        <dt>Total Built-up:</dt>
                        <dd className="font-numeric">{project.totalArea}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              {project.availableMaterials && project.availableMaterials.length > 0 && (
                <div>
                  <h4 className="ks-lightbox-section-title">Documented Materials</h4>
                  <ul className="ks-values-list">
                    {project.availableMaterials.map((mat, idx) => (
                      <li key={idx} className="ks-values-list__item">
                        <Icon name="file-text" className="ks-icon ks-icon--gold" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="ks-stack-sm">
                <a
                  href={getRoutePath('contact')}
                  onClick={handleEnquireClick}
                  className="ks-btn ks-btn--olive ks-btn--full"
                >
                  <span>{isBlueprintPlaceholder ? 'Request Plans' : 'Enquire about this project'}</span>
                  <Icon name="arrow-right" />
                </a>
                <button type="button" onClick={onClose} className="ks-btn ks-btn--subtle ks-btn--full">
                  Close Preview
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};
