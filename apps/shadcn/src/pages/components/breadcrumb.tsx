import { DotIcon, FolderIcon, HouseIcon } from "lucide-react";
import { Fragment, type ReactNode } from "react";

import { ComponentPage, Example } from "@/components/example";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function Trail({ children, separator }: { children: ReactNode[]; separator?: ReactNode }) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {children.map((child, index) => (
          <Fragment key={index}>
            {index > 0 && <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>}
            <BreadcrumbItem>{child}</BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default function BreadcrumbPageExamples() {
  return (
    <ComponentPage slug="breadcrumb">
      <Example name="Default">
        <Trail>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          <BreadcrumbLink href="#components">Components</BreadcrumbLink>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </Trail>
      </Example>
      <Example name="Custom Separator">
        <Trail separator={<DotIcon />}>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          <BreadcrumbLink href="#components">Components</BreadcrumbLink>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </Trail>
      </Example>
      <Example name="With Icon">
        <Trail>
          <BreadcrumbLink href="#home" className="flex items-center gap-1.5">
            <HouseIcon className="size-4" /> Home
          </BreadcrumbLink>
          <BreadcrumbPage className="flex items-center gap-1.5">
            <FolderIcon className="size-4" /> Components
          </BreadcrumbPage>
        </Trail>
      </Example>
      <Example name="Ellipsis">
        <Trail>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          <BreadcrumbEllipsis />
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </Trail>
      </Example>
      <Example name="Dropdown">
        <Trail>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button size="icon-sm" variant="ghost" aria-label="Toggle menu" />}
            >
              <BreadcrumbEllipsis />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuGroup>
                <DropdownMenuItem>Documentation</DropdownMenuItem>
                <DropdownMenuItem>Themes</DropdownMenuItem>
                <DropdownMenuItem>GitHub</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </Trail>
      </Example>
    </ComponentPage>
  );
}
