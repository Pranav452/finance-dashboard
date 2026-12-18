import { brand } from "@/lib/brand";

export default function PoweredByNeev() {
  return (
    <div className="flex flex-col items-center gap-1 border-b border-zinc-800 px-4 py-4">
      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
        {brand.poweredByLabel}
      </span>
      {brand.logoPath ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={brand.logoPath} alt={brand.productName} className="h-7 w-auto" />
      ) : (
        <span className="text-xl font-extrabold tracking-widest text-white">
          {brand.productName}
        </span>
      )}
    </div>
  );
}
