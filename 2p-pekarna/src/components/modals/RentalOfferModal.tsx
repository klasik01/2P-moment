import { useState } from "react";
import { pekarnaConfig } from "../../data/pekarna";
import offer from "../../data/rental-offer.json";
import type { Translations } from "../../i18n";
import { asset } from "../../utils/asset";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Modal } from "../ui/Modal";

type Props = {
  t: Translations;
  onClose: () => void;
};

export function RentalOfferModal({ t, onClose }: Props) {
  const [activePhoto, setActivePhoto] = useState(0);
  const photo = offer.photos[activePhoto];
  const { phone } = pekarnaConfig.contact;

  return (
    <Modal
      className="rental-offer"
      closeLabel={t.common.close}
      labelledBy="rental-offer-title"
      onClose={onClose}
      manageFocus
    >
      <div className="rental-offer__layout">
        <div className="rental-offer__gallery">
          <img className="rental-offer__photo" src={asset(photo.src)} alt={photo.alt} />
          <div className="rental-offer__thumbnails">
            {offer.photos.map(({ src, alt }, index) => (
              <button
                key={src}
                type="button"
                aria-label={alt}
                aria-pressed={index === activePhoto}
                onClick={() => setActivePhoto(index)}
              >
                <img src={asset(src)} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="rental-offer__body">
          <h2 className="modal__title" id="rental-offer-title">{offer.title}</h2>
          <p>{offer.description}</p>
          <dl className="rental-offer__spec">
            <dt>{offer.dimensionsLabel}</dt>
            <dd>{offer.dimensions}</dd>
          </dl>
          <div className="rental-offer__contact">
            <Button
              href={offer.contactHref}
              block
              onClick={(event) => {
                if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) onClose();
              }}
            >
              {offer.contactLabel}
              <Icon name="arrow-right" size={18} />
            </Button>
            <a className="btn btn--ghost btn--block" href={`tel:${phone.replace(/\s/g, "")}`}>
              <Icon name="phone" size={18} />
              {phone}
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
