import { ChainGraph } from "@/components/chain-graph";
import { NextStep, PageTitle } from "@/components/ui";
import { caseParams, getCase } from "@/mock/cases";

export const dynamicParams = false;
export const generateStaticParams = caseParams;

export default async function ChainPage({ params }: PageProps<"/cases/[id]/chain">) {
  const c = getCase((await params).id);
  return (
    <>
      <div className="mb-8">
        <PageTitle
          title={{ bn: "মালিকানা শৃঙ্খল", en: "Ownership chain" }}
          lead={{
            bn: "জমিটি কার কাছ থেকে কার কাছে, কখন এবং কীভাবে গেছে: উত্তরাধিকার, বিক্রয়, হেবা বা নামজারি।",
            en: "Who owned the plot, when, and how it passed on: by inheritance, sale, gift (heba) or mutation.",
          }}
        />
      </div>
      <ChainGraph c={c} />
      <NextStep
        href={`/cases/${c.id}/shares/`}
        label={{ bn: "ওয়ারিশ অংশ দেখুন", en: "View inheritance shares" }}
      />
    </>
  );
}
