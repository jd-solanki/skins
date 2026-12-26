import { ArrowUpRightIcon, BadgeCheckIcon, BookmarkIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";

export default function BadgePage() {
  return (
    <ComponentPage slug="badge">
      <Example name="Default">
        <Badge>Badge</Badge>
      </Example>
      <Example name="Secondary">
        <Badge variant="secondary">Secondary</Badge>
      </Example>
      <Example name="Destructive">
        <Badge variant="destructive">Destructive</Badge>
      </Example>
      <Example name="Outline">
        <Badge variant="outline">Outline</Badge>
      </Example>
      <Example name="Ghost">
        <Badge variant="ghost">Ghost</Badge>
      </Example>
      <Example name="Link">
        <Badge variant="link">Link</Badge>
      </Example>
      <Example name="With Icon">
        <div className="flex flex-wrap items-start gap-2">
          <Badge variant="secondary">
            <BadgeCheckIcon data-icon="inline-start" /> Verified
          </Badge>
          <Badge variant="outline">
            Bookmark <BookmarkIcon data-icon="inline-end" />
          </Badge>
        </div>
      </Example>
      <Example name="Spinner">
        <div className="flex flex-wrap items-start gap-2">
          <Badge variant="destructive">
            <Spinner data-icon="inline-start" /> Deleting
          </Badge>
          <Badge variant="secondary">
            Generating <Spinner data-icon="inline-end" />
          </Badge>
        </div>
      </Example>
      <Example name="Invalid">
        <div className="flex flex-wrap items-start gap-2">
          <Badge aria-invalid>Default</Badge>
          <Badge variant="outline" aria-invalid>
            Outline
          </Badge>
        </div>
      </Example>
      <Example name="As Link">
        <div className="flex flex-wrap items-start gap-2">
          <Badge render={<a href="#default" />}>
            Default <ArrowUpRightIcon data-icon="inline-end" />
          </Badge>
          <Badge variant="secondary" render={<a href="#secondary" />}>
            Secondary
          </Badge>
          <Badge variant="destructive" render={<a href="#destructive" />}>
            Destructive
          </Badge>
          <Badge variant="outline" render={<a href="#outline" />}>
            Outline
          </Badge>
          <Badge variant="ghost" render={<a href="#ghost" />}>
            Ghost
          </Badge>
          <Badge variant="link" render={<a href="#link" />}>
            Link
          </Badge>
        </div>
      </Example>
    </ComponentPage>
  );
}
