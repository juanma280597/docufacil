import { getGeneratorBySlug } from "@/lib/catalog";
import { pageMetadata } from "@/lib/pageMetadata";
import PagareGenerator from "@/components/generators/PagareGenerator";
import SeoGuideSection from "@/components/SeoGuideSection";
import ProximamenteBanner from "@/components/ProximamenteBanner";

const info = getGeneratorBySlug("pagare");

export const metadata = pageMetadata({
  title: info.seoTitle,
  description: info.seoDescription,
  path: "/pagare/",
});

export default function PagarePage() {
  return (
    <div className="pb-12">
      <PagareGenerator />
      <SeoGuideSection info={info} />
      <ProximamenteBanner />
    </div>
  );
}
