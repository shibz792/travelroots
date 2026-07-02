import { Mail, Phone } from "lucide-react";
import { prisma } from "@/lib/db";
import { InquiryStatusSelect } from "@/components/admin/InquiryStatusSelect";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteInquiry } from "@/app/admin/(dashboard)/inquiries/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Inquiries" };

const travelTypeLabels: Record<string, string> = {
  family: "Family",
  couple: "Couple",
  solo: "Solo",
  friends: "Friends / Group",
  business: "Business",
};

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Inquiries</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {inquiries.length} inquir{inquiries.length === 1 ? "y" : "ies"} from the planning form
          and contact page
        </p>
      </div>

      <div className="mt-6 space-y-4">
        {inquiries.map((inquiry) => (
          <div key={inquiry.id} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-heading text-base font-bold text-foreground">{inquiry.name}</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <a href={`mailto:${inquiry.email}`} className="flex items-center gap-1 hover:text-brand-blue">
                    <Mail className="h-3.5 w-3.5" />
                    {inquiry.email}
                  </a>
                  <a href={`tel:${inquiry.phone}`} className="flex items-center gap-1 hover:text-brand-blue">
                    <Phone className="h-3.5 w-3.5" />
                    {inquiry.phone}
                  </a>
                  <span>{inquiry.createdAt.toLocaleDateString("en-US", { dateStyle: "medium" })}</span>
                  <span className="rounded-full bg-muted px-2 py-0.5 font-semibold">
                    {inquiry.source === "planning_modal" ? "Trip Planner" : "Contact Form"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <InquiryStatusSelect id={inquiry.id} status={inquiry.status} />
                <DeleteButton
                  action={deleteInquiry.bind(null, inquiry.id)}
                  confirmMessage={`Delete this inquiry from ${inquiry.name}?`}
                  label=""
                />
              </div>
            </div>

            {inquiry.source === "planning_modal" ? (
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {inquiry.travelType ? (
                  <span className="rounded-full bg-brand-teal-light px-2.5 py-1 font-semibold text-brand-teal-dark">
                    {travelTypeLabels[inquiry.travelType] ?? inquiry.travelType}
                    {inquiry.travelers ? ` · ${inquiry.travelers} travellers` : ""}
                  </span>
                ) : null}
                {inquiry.destination ? (
                  <span className="rounded-full bg-brand-blue/10 px-2.5 py-1 font-semibold text-brand-blue">
                    {inquiry.destination}
                  </span>
                ) : null}
                {inquiry.timing ? (
                  <span className="rounded-full bg-brand-lime/20 px-2.5 py-1 font-semibold text-brand-lime-dark">
                    {inquiry.timing}
                  </span>
                ) : null}
                {inquiry.budget ? (
                  <span className="rounded-full bg-muted px-2.5 py-1 font-semibold text-foreground">
                    {inquiry.budget}
                  </span>
                ) : null}
                {inquiry.tourTitle ? (
                  <span className="rounded-full bg-brand-coral/10 px-2.5 py-1 font-semibold text-brand-coral-dark">
                    Re: {inquiry.tourTitle}
                  </span>
                ) : null}
              </div>
            ) : null}

            {inquiry.message ? (
              <p className="mt-3 rounded-xl bg-muted/50 p-3 text-sm text-muted-foreground">
                {inquiry.message}
              </p>
            ) : null}
          </div>
        ))}

        {inquiries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No inquiries yet. They&apos;ll show up here as soon as someone submits the planning
            form or contact page.
          </div>
        ) : null}
      </div>
    </div>
  );
}
