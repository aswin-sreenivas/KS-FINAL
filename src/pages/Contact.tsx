/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Corporate Contact & Consultation Desk
 */

import React from 'react';
import { COMPANY_INFO } from '../data/company';
import { WhatsAppDirectDesk } from '../components/WhatsAppDirectDesk';
import { Icon } from '../components/Icon';

export const Contact: React.FC = () => {
  const mapEmbedUrl = `https://www.google.com/maps?q=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}&z=17&hl=en&output=embed`;

  return (
    <div className="ks-page-wrap">
      <section className="ks-page-header" aria-labelledby="contact-hero-heading">
        <div className="corporate-container">
          <hgroup className="ks-page-header__inner">
            <span className="ks-kicker ks-kicker--light">Engineering Consultation &amp; Desk</span>
            <h1 id="contact-hero-heading" className="ks-page-header__title">
              Contact Us
            </h1>
            <p className="ks-page-header__desc">
              Reach our engineering office in Feroke, Calicut to discuss building construction works or precision land surveying.
            </p>
          </hgroup>
        </div>
      </section>

      <div className="corporate-container ks-stack">
        <div className="ks-split-12 ks-split-12--start">
          <div className="ks-col-5 ks-stack-md">
            <hgroup className="ks-stack-xs">
              <span className="ks-kicker">Official Registered Office</span>
              <h2 className="ks-heading-lg">{COMPANY_INFO.fullName}</h2>
              <p className="ks-kicker ks-kicker--compact">{COMPANY_INFO.tagline}</p>
            </hgroup>

            <div className="ks-contact-cards">
              <div className="ks-info-tile ks-info-tile--row">
                <div className="ks-index-badge ks-index-badge--wa" aria-hidden="true">
                  <Icon name="message-square" className="ks-icon ks-icon--md" />
                </div>
                <div className="ks-contact-tile-body">
                  <span className="ks-info-tile__label">WhatsApp (Official Desk)</span>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                      COMPANY_INFO.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-numeric ks-contact-primary-link"
                  >
                    {COMPANY_INFO.displayWhatsApp}
                  </a>
                  <p className="ks-contact-note">
                    Instant messaging for drawings, site surveys, and quotes.
                  </p>
                </div>
              </div>

              <div className="ks-info-tile ks-info-tile--row">
                <div className="ks-index-badge" aria-hidden="true">
                  <Icon name="mail" className="ks-icon ks-icon--md" />
                </div>
                <div className="ks-contact-tile-body">
                  <span className="ks-info-tile__label">Official Email</span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="ks-contact-email-link"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <p className="ks-contact-note">
                    Send tender documents, architectural CAD files, and enquiries.
                  </p>
                </div>
              </div>

              <div className="ks-info-tile ks-info-tile--row">
                <div className="ks-index-badge" aria-hidden="true">
                  <Icon name="map-pin" className="ks-icon ks-icon--md" />
                </div>
                <div className="ks-contact-tile-body">
                  <span className="ks-info-tile__label">Office Location</span>
                  <address className="ks-contact-address">
                    {`${COMPANY_INFO.address.line1}, ${COMPANY_INFO.address.landmark}`}
                    <br />
                    {`${COMPANY_INFO.address.postOffice}, ${COMPANY_INFO.address.city} – ${COMPANY_INFO.address.pincode}`}
                    <br />
                    <span className="ks-contact-address__region">
                      {`${COMPANY_INFO.address.state}, ${COMPANY_INFO.address.country}`}
                    </span>
                  </address>
                </div>
              </div>

              <div className="ks-info-tile ks-info-tile--row">
                <div className="ks-index-badge" aria-hidden="true">
                  <Icon name="file-text" className="ks-icon ks-icon--md" />
                </div>
                <div className="ks-contact-tile-body">
                  <span className="ks-info-tile__label">Tax Registration</span>
                  <p className="font-numeric ks-contact-tax">
                    {`GSTIN: ${COMPANY_INFO.gstin}`}
                  </p>
                  <p className="ks-contact-note">
                    Official Goods &amp; Services Tax identification number.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <section
            className="ks-col-7 ks-contact-desk-card"
            aria-labelledby="contact-desk-heading"
          >
            <hgroup className="ks-stack-xs">
              <span className="ks-kicker">Direct WhatsApp Consultation</span>
              <h2 id="contact-desk-heading" className="ks-heading-lg">
                Send Project Enquiry via WhatsApp
              </h2>
              <p className="ks-body-copy">
                Fill in your project details below to prepare a structured engineering brief and connect directly with our team on WhatsApp.
              </p>
            </hgroup>

            <WhatsAppDirectDesk variant="page" />
          </section>
        </div>

        <section className="ks-map-panel" aria-labelledby="office-map-heading">
          <div className="ks-map-panel__head">
            <div>
              <h2 id="office-map-heading" className="ks-heading-md">Office Location Map</h2>
              <p className="ks-contact-note">
                {`${COMPANY_INFO.address.landmark}, Feroke, Calicut, ${COMPANY_INFO.address.state} – ${COMPANY_INFO.address.pincode}`}
              </p>
            </div>
            <a
              href={COMPANY_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ks-link-action ks-link-action--gold"
            >
              Open in Google Maps
              <Icon name="external-link" />
            </a>
          </div>

          <div className="ks-map-frame">
            <iframe
              title="K S Associates Office Location Map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
