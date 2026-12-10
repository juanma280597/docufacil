import { getGeneratorBySlug } from "@/lib/catalog";
import { pageMetadata } from "@/lib/pageMetadata";
import ArrendamientoGenerator from "@/components/generators/ArrendamientoGenerator";
import SeoGuideSection from "@/components/SeoGuideSection";
import ProximamenteBanner from "@/components/ProximamenteBanner";

const info = getGeneratorBySlug("contrato-arrendamiento");

export const metadata = pageMetadata({
  title: info.seoTitle,
  description: info.seoDescription,
  path: "/contrato-arrendamiento/",
});

export default function ContratoArrendamientoPage() {
  return (
    <div className="pb-12">
      <ArrendamientoGenerator />
      <SeoGuideSection info={info} />
      <ProximamenteBanner />
    </div>
  );
}
