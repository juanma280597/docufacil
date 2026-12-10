import { getGeneratorBySlug } from "@/lib/catalog";
import { pageMetadata } from "@/lib/pageMetadata";
import CartaPoderGenerator from "@/components/generators/CartaPoderGenerator";
import SeoGuideSection from "@/components/SeoGuideSection";
import ProximamenteBanner from "@/components/ProximamenteBanner";

const info = getGeneratorBySlug("carta-poder");

export const metadata = pageMetadata({
  title: info.seoTitle,
  description: info.seoDescription,
  path: "/carta-poder/",
});

export default function CartaPoderPage() {
  return (
    <div className="pb-12">
      <CartaPoderGenerator />
      <SeoGuideSection info={info} />
      <ProximamenteBanner />
    </div>
  );
}
