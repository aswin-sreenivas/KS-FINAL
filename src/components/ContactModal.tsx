/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Corporate Contact Modal
 */

import React, { useId, useRef } from 'react';
import { WhatsAppDirectDesk } from './WhatsAppDirectDesk';
import { ServiceCategory } from '../types/app';
import { useDialogBehavior } from '../hooks/useDialogBehavior';
import { Icon } from './Icon';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: ServiceCategory | '';
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  defaultService,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialogBehavior(isOpen, onClose, modalRef);

  if (!isOpen) return null;

  return (
    <div onClick={onClose} className="ks-modal-backdrop">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="ks-modal-panel ks-modal-panel--sm"
      >
        <div className="ks-modal-header">
          <div>
            <h2 id={titleId} className="ks-modal-header__title">
              Direct WhatsApp Consultation
            </h2>
            <p className="ks-kicker ks-kicker--light ks-kicker--compact">
              K S Associates · Instant Engineering Brief
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ks-icon-btn"
            aria-label="Close dialog"
          >
            <Icon name="x" className="ks-icon ks-icon--lg" />
          </button>
        </div>

        <div className="ks-modal-body">
          <WhatsAppDirectDesk defaultService={defaultService} variant="modal" />
        </div>
      </div>
    </div>
  );
};
