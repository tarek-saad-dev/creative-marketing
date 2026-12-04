import { Container } from "@/components/ui/container";
import { CinematicSection } from "@/components/ui/cinematic-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { GrowthStudio } from "@/components/sections/commercial/growth-studio";
import { PackageComparison } from "@/components/sections/commercial/package-comparison";
import { LeadOpenButton } from "@/components/lead/lead-open-button";
import { DistributedProof } from "@/components/sections/commercial/distributed-proof";
import type { PublicPackageCard } from "@/server/services/commercial-landing.service";
import type { PublicTestimonial } from "@/server/services/commercial-landing.service";

import type {PackageArtworks} from "@/lib/content/package-artwork";
type PricingSectionProps = {
  artworks?:PackageArtworks;
  packages: PublicPackageCard[];
  featuredTestimonial?: PublicTestimonial | null;
  hasActiveOffer: boolean;
  title?:string;
  preview?:boolean;
};

export function PricingSection({
  packages,
  featuredTestimonial,
  hasActiveOffer,
  title,preview=false,artworks,
}: PricingSectionProps) {
  return (
    <CinematicSection
      id="packages"
      aria-labelledby="packages-heading"
      className="scroll-mt-nav section-space"
      backdropWord="GROWTH"
      backdropPosition="start"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            id="packages-heading"
            eyebrow="CM / THE GROWTH STUDIO"
            title={title??"كل براند ليه بداية. اختار خطوتك الجاية."}
            description={
              packages.length > 0
                ? hasActiveOffer
                  ? "مستويات واضحة مع أسعار عرض سارية الآن على الباكدجات المؤهلة."
                  : "مستويات واضحة، من تأسيس الاتجاه إلى الإدارة والتطوير المستمر."
                : undefined
            }
          />
        </Reveal>

        {packages.length === 0 ? (
          <div className="card-glow rounded-2xl card-glass p-8">
            <p className="font-headline text-xl font-semibold text-foreground">
              نعمل حاليًا على تجهيز الباكدجات بصورتها النهائية.
            </p>
            <p className="body-text mt-3 max-w-2xl">
              يمكنك إرسال تفاصيل مشروعك للحصول على عرض مناسب.
            </p>
            <LeadOpenButton
              source="packages_empty"
              isCustom
              className="mt-5"
              variant="primary"
            >
              أرسل تفاصيل مشروعك
            </LeadOpenButton>
          </div>
        ) : (
          <>
            <GrowthStudio packages={packages} preview={preview} artworks={artworks}/>

            {featuredTestimonial ? (
              <DistributedProof
                testimonial={featuredTestimonial}
                slot="pricing"
              />
            ) : null}

            {packages.length>1&&<details className="rounded-2xl border border-white/20 bg-[#2c1f73]/60 p-4 sm:p-6"><summary className="cursor-pointer font-headline text-lg font-semibold text-white">قارن الباكدجات بالتفصيل</summary><div className="mt-4"><PackageComparison packages={packages}/></div></details>}

            <div className="card-glow rounded-2xl card-glass px-6 py-6 text-center">
              <p className="font-headline text-lg font-semibold text-foreground">
                تحتاج عرضًا مخصصًا؟
              </p>
              <p className="body-text-muted mt-2">
                احكِ لنا تفاصيل مشروعك ونقترح عليك عرضًا مناسبًا لاحتياجاتك.
              </p>
              {!preview&&<LeadOpenButton
                source="custom_package"
                isCustom
                className="mt-4"
                variant="secondary"
              >
                اطلب عرضًا مخصصًا
              </LeadOpenButton>}
            </div>
          </>
        )}
      </Container>
    </CinematicSection>
  );
}
