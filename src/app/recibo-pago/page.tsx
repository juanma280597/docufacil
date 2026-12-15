import { getGeneratorBySlug } from "@/lib/catalog";
import { pageMetadata } from "@/lib/pageMetadata";
import ReciboPagoGenerator from "@/components/generators/ReciboPagoGenerator";
import SeoGuideSection from "@/components/SeoGuideSection";
import ProximamenteBanner from "@/components/ProximamenteBanner";

const info = getGeneratorBySlug("recibo-pago");

export const metadata = pageMetadata({
  title: info.seoTitle,
  description: info.seoDescription,
  path: "/recibo-pago/",
});

export default function ReciboPagoPage() {
  return (
    <div className="pb-12">
      <ReciboPagoGenerator />
      <SeoGuideSection info={info} />
      <ProximamenteBanner />
    </div>
  );
}
