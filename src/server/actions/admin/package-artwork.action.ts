"use server";
import {z} from "zod";
import {AdminRole} from "@/generated/prisma";
import {withAdminMutation} from "@/server/auth/admin-mutation";
import {prisma} from "@/lib/db/prisma";
import {PACKAGE_ART_KEY,artworkSchema,packageArtId,defaultArtwork,readPackageArtworks} from "@/lib/content/package-artwork";
import {listMediaLibrary} from "@/server/services/admin/media-library.service";
import {revalidateHomepage} from "@/server/services/revalidation.service";
import {revalidatePath} from "next/cache";
export async function savePackageArtworkAction(raw:unknown){
 return withAdminMutation({minimumRole:AdminRole.ADMIN,audit:r=>({action:"package.artwork.update",entityType:"Package",entityId:r.id})},async()=>{
 const input=z.object({id:packageArtId,value:artworkSchema,expected:artworkSchema}).parse(raw);
 if(input.value.image&&input.value.image!==input.expected.image){const library=await listMediaLibrary();if(!library.some(i=>i.type==="IMAGE"&&i.url===input.value.image))throw new Error("اختر صورة موجودة في مكتبة الوسائط.");}
 const result=await prisma.$transaction(async tx=>{
 const pkg=await tx.package.findUnique({where:{id:input.id},select:{id:true,deletedAt:true}});if(!pkg||pkg.deletedAt)throw new Error("الباقة غير موجودة");
 const row=await tx.siteSetting.findUnique({where:{key:PACKAGE_ART_KEY}}),current=readPackageArtworks(row?.value);
 if(JSON.stringify(current[input.id]??defaultArtwork)!==JSON.stringify(input.expected))throw new Error("تم تغيير التصميم من مكان آخر. أعد تحميل الصفحة.");
 const ids=await tx.package.findMany({where:{id:{in:Object.keys(current)},deletedAt:null},select:{id:true}});const live=new Set(ids.map(p=>p.id));
 const next=Object.fromEntries(Object.entries(current).filter(([id])=>live.has(id)));
 if(JSON.stringify(input.value)===JSON.stringify(defaultArtwork))delete next[input.id];else next[input.id]=input.value;
 if(Object.keys(next).length>500)throw new Error("وصلت إعدادات التصاميم إلى الحد المسموح.");
 await tx.siteSetting.upsert({where:{key:PACKAGE_ART_KEY},create:{key:PACKAGE_ART_KEY,value:next,description:"Package artwork presentation settings"},update:{value:next}});return {id:pkg.id};
 },{isolationLevel:"Serializable"});
 revalidateHomepage();revalidatePath("/preview/pricing");revalidatePath("/admin/website");revalidatePath("/admin/content");return result;
 });
}
