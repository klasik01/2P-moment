import type { CommercialPageData } from "../types";
import type { Translations } from "../i18n";
import { ContentSection, GallerySection } from "../components/sections";
import { SEOHead } from "../components/ui";
import offer from "../data/rental-offer.json";

type Props = {
  t: Translations;
  data: CommercialPageData;
  onRentalOfferOpen?: () => void;
};

export function CommercialPage({ t, data, onRentalOfferOpen }: Props) {
  return (
    <>
      <SEOHead meta={data.seo} />
      <ContentSection
        data={data.intro}
        extraAction={onRentalOfferOpen && (
          <button
            type="button"
            className="btn btn--ghost"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              onRentalOfferOpen();
            }}
          >
            {offer.openLabel}
          </button>
        )}
      />
      {/* Minigalerie — menší dlaždice, prostory jsou doplňková nabídka. */}
      <GallerySection
        data={data.gallery}
        t={t}
        id="galerie-prostor"
        variant="compact"
        muted
      />
      <ContentSection data={data.contactCta} />
    </>
  );
}
