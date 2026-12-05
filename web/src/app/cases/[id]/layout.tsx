import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CaseStepper } from "@/components/case-stepper";
import { Badge, Container } from "@/components/ui";
import { N, T } from "@/lib/i18n";
import { getCase } from "@/mock/cases";
import { statusLabel, statusTone } from "@/mock/labels";

export default async function CaseLayout({ children, params }: LayoutProps<"/cases/[id]">) {
  const { id } = await params;
  const c = getCase(id);

  return (
    <Container className="pt-8">
      <Link href="/cases/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
        <T bn="সব কেস" en="All cases" />
      </Link>

      <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-xs tabular text-muted">{c.code}</span>
            <Badge tone={statusTone[c.status]} label={statusLabel[c.status]} />
          </div>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">
            <T {...c.applicant} />
            <span className="font-normal text-muted">
              {" · "}
              <T {...c.purpose} />
            </span>
          </h2>
        </div>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm sm:flex sm:gap-8">
          <div>
            <dt className="text-xs text-muted"><T bn="মৌজা" en="Mouza" /></dt>
            <dd>
              <T {...c.mouza} /> · <T bn="জেএল" en="JL" /> <N v={c.jl} />
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted"><T bn="দাগ" en="Dag" /></dt>
            <dd className="tabular"><N v={c.dag} /></dd>
          </div>
          <div>
            <dt className="text-xs text-muted"><T bn="পরিমাণ" en="Area" /></dt>
            <dd className="tabular">
              <N v={c.area} /> <T bn="শতাংশ" en="decimals" />
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted"><T bn="ঋণ" en="Loan" /></dt>
            <dd className="tabular"><T {...c.loan} /></dd>
          </div>
        </dl>
      </div>

      <div className="mt-8">
        <CaseStepper id={c.id} withPledge={Boolean(c.pledge)} />
      </div>

      <div className="pt-10">{children}</div>
    </Container>
  );
}
