import {z} from "zod";
import {isImageCandidate,canUseNextImage} from "../media/public-media";
export const PACKAGE_ART_KEY="landing.packageArtwork";
export const artworkLooks=["auto","launch","create","brand","content","growth"] as const;
export const artworkColors=["auto","mint","cyan","lilac"] as const;
export const artworkSchema=z.object({look:z.enum(artworkLooks).default("auto"),accent:z.enum(artworkColors).default("auto"),image:z.string().max(1000).refine(v=>!v||(isImageCandidate(v)&&canUseNextImage(v)),"اختر صورة من مكتبة الموقع").default(""),alt:z.string().trim().max(240).default("")});
export type PackageArtwork=z.infer<typeof artworkSchema>;
export type PackageArtworks=Record<string,PackageArtwork>;
export const defaultArtwork:PackageArtwork={look:"auto",accent:"auto",image:"",alt:""};
export const packageArtId=z.string().regex(/^[a-zA-Z0-9_-]{1,160}$/).refine(s=>!["__proto__","constructor","prototype"].includes(s));
export function readPackageArtworks(raw:unknown):PackageArtworks{if(!raw||typeof raw!=="object"||Array.isArray(raw))return {};return Object.fromEntries(Object.entries(raw).slice(0,500).flatMap(([key,value])=>{const parsed=artworkSchema.safeParse(value);return packageArtId.safeParse(key).success&&parsed.success?[[key,parsed.data]]:[]}));}
export const artworkAccents={mint:"#27e8c7",cyan:"#67e8f9",lilac:"#c4b5fd"} as const;
export function resolveArtworkLook(look:PackageArtwork["look"],fallback:number){return look==="auto"?fallback:artworkLooks.indexOf(look)-1;}
