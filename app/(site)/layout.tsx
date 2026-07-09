import StudioNav from "@/components/StudioNav";
import { SiteFooter, siteStyles } from "@/components/site";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={siteStyles.shell}>
      <StudioNav />
      <div className={`${siteStyles.main} ${siteStyles.mainWithNav}`}>
        {children}
      </div>
      <SiteFooter />
    </div>
  );
}
