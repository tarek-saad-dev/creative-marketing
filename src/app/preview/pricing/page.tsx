import Link from "next/link";
import {AdminRole} from "@/generated/prisma";
import {requireRole} from "@/server/auth/require-admin";
import {pricingProposals} from "@/lib/admin/package-pricing";
import type {PublicPackageCard} from "@/server/services/commercial-landing.service";
import {PricingSection} from "@/components/sections/commercial/pricing-section";
import {LeadFunnelProvider} from "@/components/lead/lead-funnel-provider";
import {AuroraMarketingMain} from "@/components/layout/aurora-marketing-main";
export const dynamic="force-dynamic";
export const metadata={title:"معاينة خاصة | Growth Studio",robots:{index:false,follow:false}};
export default async function Page(){
 await requireRole(AdminRole.ADMIN);
 const packages:PublicPackageCard[]=pricingProposals.map((p,i)=>({id:"proposal-"+p.slug,slug:p.slug,name:p.name,tagline:p.tagline,description:p.description,idealFor:p.idealFor,originalPrice:String(p.price),currency:"EGP",billingPeriod:p.billing,startTimeText:null,revisionCount:p.revisions,isFeatured:p.slug==="brand-presence",displayOrder:i,features:p.features.map((title,j)=>({id:p.slug+"-"+j,title,description:null,category:null,included:true,displayOrder:j})),offerPrice:null,savingAmount:null,savingPercent:null}));
 return <div dir="rtl"><div className="sticky top-0 z-[110] flex flex-wrap items-center justify-between gap-3 bg-[#18214d] p-3 text-sm text-white"><p>معاينة خاصة · أسعار ومحتوى مقترح فقط، لا تُرسل طلبات ولا تُنشر للزوار.</p><Link className="rounded-lg bg-[#27e8c7] px-4 py-2 font-bold text-[#111827]" href="/admin/website?section=packages">العودة للباقات</Link></div><LeadFunnelProvider packages={[]} services={[]} hasWhatsApp={false} readOnly><AuroraMarketingMain><PricingSection packages={packages} hasActiveOffer={false} preview/></AuroraMarketingMain></LeadFunnelProvider></div>;
}
