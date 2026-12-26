import { ArrowUpRightIcon, BadgeCheck, BookmarkIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";

export default function BadgePage() {
  return (
    <ComponentPage slug="badge">
      <Example name="Demo" docs="badge-demo">
        <div className="flex w-full flex-wrap justify-center gap-2">
          <Badge>Badge</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </Example>
      <Example name="Variants" docs="badge-variants">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="ghost">Ghost</Badge>
        </div>
      </Example>
      <Example name="With Icon" docs="badge-icon">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <BadgeCheck data-icon="inline-start" />
            Verified
          </Badge>
          <Badge variant="outline">
            Bookmark
            <BookmarkIcon data-icon="inline-end" />
          </Badge>
        </div>
      </Example>
      <Example name="With Spinner" docs="badge-spinner">
        <div className="flex flex-wrap gap-2">
          <Badge variant="destructive">
            <Spinner data-icon="inline-start" />
            Deleting
          </Badge>
          <Badge variant="secondary">
            Generating
            <Spinner data-icon="inline-end" />
          </Badge>
        </div>
      </Example>
      <Example name="Link" docs="badge-link">
        <Badge render={<a href="#link" />}>
          Open Link <ArrowUpRightIcon data-icon="inline-end" />
        </Badge>
      </Example>
      <Example name="Custom Colors" docs="badge-colors">
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            Blue
          </Badge>
          <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
            Green
          </Badge>
          <Badge className="bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300">Sky</Badge>
          <Badge className="bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
            Purple
          </Badge>
          <Badge className="bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300">Red</Badge>
        </div>
      </Example>

      <Example name="Variants As Links">
        <div className="flex flex-wrap items-start gap-2">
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
      <Example name="Invalid">
        <div className="flex flex-wrap items-start gap-2">
          <Badge aria-invalid>Default</Badge>
          <Badge variant="outline" aria-invalid>
            Outline
          </Badge>
        </div>
      </Example>
    </ComponentPage>
  );
}
