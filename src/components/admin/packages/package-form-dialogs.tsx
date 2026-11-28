"use client";

import type {PackageFormInput} from "@/lib/validation/admin/package";
import { Plus, Pencil } from "lucide-react";
import { AdminFormDialog } from "@/components/admin/admin-form-dialog";
import { PackageForm } from "@/components/admin/packages/package-form";
import type { Package, PackageFeature } from "@/generated/prisma";

type PackageWithFeatures = Omit<Package,"originalPrice"> & {originalPrice:string|null} & { features: PackageFeature[] };

export function CreatePackageDialog({commercial=false,initialOpen=false,preset,triggerLabel="إضافة باقة"}:{commercial?:boolean;initialOpen?:boolean;preset?:PackageFormInput;triggerLabel?:string}={}) {
  return (
    <AdminFormDialog
      initialOpen={initialOpen}
      title={preset?"تجهيز مسودة: "+preset.name:"إضافة باقة جديدة"}
      widthClassName="max-w-3xl"
      trigger={open => (
        <button
          type="button"
          onClick={open}
          className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" />
          {triggerLabel}
        </button>
      )}
    >
      {close => <PackageForm commercial={commercial} preset={preset} onDone={close} />}
    </AdminFormDialog>
  );
}

export function EditPackageDialog({
  pkg,commercial=false,initialOpen=false,
  triggerLabel = "تعديل",
  triggerClassName,
}: {
  pkg: PackageWithFeatures;commercial?:boolean;initialOpen?:boolean;
  triggerLabel?: string;
  triggerClassName?: string;
}) {
  return (
    <AdminFormDialog
      initialOpen={initialOpen}
      title={`تعديل: ${pkg.name}`}
      widthClassName="max-w-3xl"
      trigger={open => (
        <button
          type="button"
          onClick={open}
          className={
            triggerClassName ??
            "inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-semibold text-primary hover:bg-primary/10"
          }
        >
          {triggerLabel === "تعديل" ? <Pencil className="h-3.5 w-3.5" /> : null}
          {triggerLabel}
        </button>
      )}
    >
      {close => <PackageForm pkg={pkg} commercial={commercial} onDone={close} />}
    </AdminFormDialog>
  );
}
