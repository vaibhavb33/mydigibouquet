import Link from "next/link";
import Image from "next/image";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="surface-card rounded-3xl p-8">
        <Image
          src="/brand-logo.svg"
          alt="MyDigibouquet"
          width={64}
          height={64}
          className="mx-auto h-14 w-14 object-contain"
        />
        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
          404 &middot; PAGE NOT FOUND
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17]">
          We couldn&apos;t find that bloom
        </h1>
        <p className="mt-2 text-sm text-[#4a3629]/80">
          The page you looked for may have moved. Start a fresh bouquet or
          explore our curated gallery instead.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-pill btn-pill-compact btn-pill-primary">
            Back Home
          </Link>
          <Link
            href="/create/color/flowers"
            className="btn-pill btn-pill-compact btn-pill-outline"
          >
            Create Bouquet
          </Link>
        </div>
      </div>
    </div>
  );
}
