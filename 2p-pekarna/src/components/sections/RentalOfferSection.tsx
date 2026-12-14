import offer from "../../data/rental-offer.json";
import { asset } from "../../utils/asset";
import { Button } from "../ui/Button";

type Props = {
  id: string;
  onOpen: () => void;
};

export function RentalOfferSection({ id, onOpen }: Props) {
  const cover = offer.photos[0];
  const titleId = `${id}-title`;

  return (
    <section className="section rental-listing" id={id} aria-labelledby={titleId}>
      <div className="container">
        <header className="section-head">
          <h2 className="title" id={titleId}>{offer.sectionTitle}</h2>
        </header>
        <article className="card rental-listing__card">
          <div className="card__media">
            <img src={asset(cover.src)} alt={cover.alt} loading="lazy" />
          </div>
          <div className="card__body">
            <h3 className="card__title">{offer.title}</h3>
            <p className="card__text">{offer.description}</p>
            <dl className="rental-listing__spec">
              <dt>{offer.dimensionsLabel}</dt>
              <dd>{offer.dimensions}</dd>
            </dl>
            <div className="btn-group">
              <Button href={offer.contactHref}>{offer.contactLabel}</Button>
              <Button
                variant="ghost"
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true });
                  onOpen();
                }}
              >
                {offer.openLabel}
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
