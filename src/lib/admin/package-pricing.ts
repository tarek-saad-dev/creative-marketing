import type {PackageFormInput} from "../validation/admin/package";
// Editable commercial proposals, not live prices or seeded database records.
export const pricingProposals=[
  {
    "slug": "launch-kit",
    "name": "Launch Kit",
    "tagline": "ابدأ ظهورك بشكل احترافي",
    "description": "دفعة محتوى جاهزة للنشر لمشروع صغير أو حملة واحدة. تشمل كتابة وتصميم المحتوى، دون إدارة شهرية.",
    "idealFor": "مشروع جديد، مدرس أو صالون عاوز يجرب جودة الشغل",
    "price": 1500,
    "billing": "مرة واحدة",
    "hours": 5,
    "revisions": 1,
    "features": [
      "3 تصميمات سوشيال ميديا مع الكابشن",
      "2 ستوري مقتبسة من التصميمات",
      "مراجعة سريعة للبروفايل واقتراح تحسينات",
      "تسليم الملفات جاهزة للنشر",
      "جولة تعديلات واحدة"
    ]
  },
  {
    "slug": "starter-presence",
    "name": "Starter Presence",
    "tagline": "خليك موجود باستمرار",
    "description": "محتوى شهري اقتصادي لنشاط صغير، على منصة واحدة. العميل يوفر الصور والهوية؛ لا تشمل الفيديو أو التصوير أو الرد على الرسائل.",
    "idealFor": "مدرس مستقل أو نشاط محلي بميزانية محدودة",
    "price": 2500,
    "billing": "شهريًا",
    "hours": 9,
    "revisions": 1,
    "features": [
      "6 تصميمات أصلية مع كتابة المحتوى",
      "3 ستوري مقتبسة",
      "خطة محتوى مبسطة لشهر",
      "جدولة ونشر على منصة واحدة",
      "ملخص أداء شهري",
      "جولة تعديلات واحدة لكل دفعة"
    ]
  },
  {
    "slug": "brand-presence",
    "name": "Brand Presence",
    "tagline": "ظهور أقوى لبراندك",
    "description": "محتوى وإدارة حضور احترافية على فيسبوك وإنستجرام لنشاط جاهز للنمو. الريلز من خامات العميل، دون ميزانية إعلانات أو تصوير ميداني أو إدارة الرسائل.",
    "idealFor": "صالون أو مركز تعليمي أو نشاط محلي قائم",
    "price": 6500,
    "billing": "شهريًا",
    "hours": 22,
    "revisions": 2,
    "features": [
      "10 تصميمات أصلية مع كتابة المحتوى",
      "6 ستوري مقتبسة",
      "2 ريلز مونتاج من خامات العميل (حتى 30 ثانية)",
      "خطة شهرية ونشر على فيسبوك وإنستجرام بنفس المحتوى",
      "اجتماع متابعة وتقرير شهري",
      "جولتا تعديلات لكل دفعة"
    ]
  },
  {
    "slug": "content-engine",
    "name": "Content Engine",
    "tagline": "حوّل المحتوى لحملات منتظمة",
    "description": "نظام محتوى شهري وحملات إعلانية محددة النطاق، مع متابعة النتائج. ميزانية الإعلان والتصوير الميداني وإدارة الرسائل غير مشمولة.",
    "idealFor": "براند قائم يريد حملات ومحتوى فيديو مستمر",
    "price": 15000,
    "billing": "شهريًا",
    "hours": 50,
    "revisions": 2,
    "features": [
      "16 تصميمًا أصليًا مع كتابة المحتوى",
      "12 ستوري مقتبسة",
      "6 ريلز مونتاج من خامات العميل (حتى 30 ثانية)",
      "خطة شهرية ونشر على فيسبوك وإنستجرام وتيك توك للمحتوى المناسب",
      "إدارة حملتين Meta شهريًا بإنفاق إجمالي حتى 15000 جنيه (الإنفاق منفصل)",
      "مراجعة كل أسبوعين وتقرير شهري",
      "جولتا تعديلات لكل دفعة"
    ]
  },
  {
    "slug": "growth-partner",
    "name": "Growth Partner",
    "tagline": "شريك تسويق لنمو مشروعك",
    "description": "إدارة تسويق شهرية أوسع لعلامة واحدة، تشمل المحتوى والتحليل والحملات. ميزانية الإعلان والرد اليومي على الرسائل وتكاليف المواقع والمعدات والتصوير الإضافي منفصلة.",
    "idealFor": "براند مستقر أو نشاط متعدد الفروع يحتاج خطة متكاملة",
    "price": 25000,
    "billing": "شهريًا",
    "hours": 80,
    "revisions": 2,
    "features": [
      "20 تصميمًا أصليًا مع كتابة المحتوى",
      "16 ستوري مقتبسة",
      "8 ريلز حتى 30 ثانية",
      "جلسة تصوير واحدة شهريًا حتى 3 ساعات داخل الإسكندرية، بمعدات أساسية",
      "خطة ونشر على فيسبوك وإنستجرام وتيك توك للمحتوى المناسب",
      "إدارة 4 حملات Meta شهريًا بإنفاق إجمالي حتى 30000 جنيه (الإنفاق منفصل)",
      "اجتماع أسبوعي وتحليل أداء شهري",
      "جولتا تعديلات لكل دفعة"
    ]
  }
] as const;
export type PricingProposal=typeof pricingProposals[number];
export function proposalToDraft(p:PricingProposal):PackageFormInput{return {slug:p.slug,name:p.name,tagline:p.tagline,description:p.description,idealFor:p.idealFor,originalPrice:String(p.price),currency:"EGP",billingPeriod:p.billing,startTimeText:"",revisionCount:p.revisions,isFeatured:false,displayOrder:pricingProposals.findIndex(x=>x.slug===p.slug)+1,features:p.features.map((title,displayOrder)=>({title,description:"",category:"",included:true,displayOrder}))};}
export function calculatePackageEconomics(price:number,hours:number,hourlyCost:number,otherCost:number,targetMargin:number){if(![price,hours,hourlyCost,otherCost,targetMargin].every(Number.isFinite)||price<=0||hours<=0||hourlyCost<=0||otherCost<0||targetMargin<0||targetMargin>=100)return null;const cost=hours*hourlyCost+otherCost;return {cost,profit:price-cost,margin:(price-cost)/price*100,minimumPrice:Math.ceil(cost/(1-targetMargin/100))};}
