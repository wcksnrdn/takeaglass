import { GitHubIcon } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/wordmark";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-sm text-subtle sm:flex-row">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <Wordmark />
          <span>MIT licensed. Made for people who care about the details.</span>
        </div>
        <a href={site.repo} className="flex items-center gap-2 transition-colors hover:text-foreground">
          <GitHubIcon size={16} />
          Contribute on GitHub
        </a>
      </div>
    </footer>
  );
}
