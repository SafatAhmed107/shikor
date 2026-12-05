import { UploadPanel } from "@/components/upload-panel";
import { PageTitle } from "@/components/ui";
import { caseParams, getCase } from "@/mock/cases";

export const dynamicParams = false;
export const generateStaticParams = caseParams;

export default async function UploadPage({ params }: PageProps<"/cases/[id]/upload">) {
  const c = getCase((await params).id);
  return (
    <>
      <div className="mb-10">
        <PageTitle
          title={{ bn: "দলিল আপলোড", en: "Upload documents" }}
          lead={{
            bn: "ঋণগ্রহীতার পুরো দলিলের ফাইল যোগ করুন। একটি দলিল আলাদাভাবে নয়, সবগুলো একসাথে মিলিয়ে দেখা হয়।",
            en: "Add the borrower's whole document folder. Shikor checks the documents together, not one at a time.",
          }}
        />
      </div>
      <UploadPanel c={c} />
    </>
  );
}
