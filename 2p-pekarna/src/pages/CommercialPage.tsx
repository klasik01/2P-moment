import type { CommercialPageData } from "../types";
import type { Translations } from "../i18n";
import { ContentSection, GallerySection, RentalOfferSection } from "../components/sections";
import { SEOHead } from "../components/ui";
import rentalOffer from "../data/rental-offer.json";

const rentalOfferId = "aktualni-nabidka";

type Props = {
  t: Translations;
  data: CommercialPageData;
  onRentalOfferOpen?: () => void;
};

export function CommercialPage({ t, data, onRentalOfferOpen }: Props) {
  const intro = onRentalOfferOpen
    ? {
        ...data.intro,
        ctaSecondary: { label: rentalOffer.sectionTitle, href: `#${rentalOfferId}` },
      }
    : data.intro;

  return (
    <>
      <SEOHead meta={data.seo} />
      <ContentSection data={intro} />
      {onRentalOfferOpen && (
        <RentalOfferSection id={rentalOfferId} onOpen={onRentalOfferOpen} />
      )}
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
