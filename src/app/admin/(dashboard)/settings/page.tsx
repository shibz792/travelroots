import { SiteSettingsForm } from "@/components/admin/SiteSettingsForm";
import { getSiteSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata = { title: "Site Settings" };

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-foreground">Site Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Update your contact details, hours and brand copy shown across the site.
      </p>
      <div className="mt-6">
        <SiteSettingsForm settings={settings} />
      </div>
    </div>
  );
}
