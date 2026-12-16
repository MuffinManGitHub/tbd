import { BrandLogo } from "./brand-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <BrandLogo className="text-lg" />
        <p className="text-sm text-muted-foreground">
          Wellness, without the all-or-nothing.
        </p>
        <p className="text-sm text-muted-foreground">
          &copy; Goodform. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
