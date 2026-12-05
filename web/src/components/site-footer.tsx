import { T } from "@/lib/i18n";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>Team Blue Code · Aethermind 2026</p>
        <p>
          <T
            bn="রাউন্ড ১ স্ট্যাটিক মকআপ। সব তথ্য ও দলিল কাল্পনিক।"
            en="Round 1 static mockup. All data and documents are fictional."
          />
        </p>
      </div>
    </footer>
  );
}
