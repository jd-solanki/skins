import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ComponentPage, Example } from "@/components/example";

function PageLinks({ pages, active }: { pages: readonly number[]; active: number }) {
  return pages.map((page) => (
    <PaginationItem key={page}>
      <PaginationLink href={`#page-${page}`} isActive={page === active}>
        {page}
      </PaginationLink>
    </PaginationItem>
  ));
}

function PaginationDemo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

function PaginationSimple() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">4</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">5</PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

function PaginationIconsOnly() {
  return (
    <div className="flex items-center justify-between gap-4">
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="select-rows-per-page">Rows per page</FieldLabel>
        <Select defaultValue="25">
          <SelectTrigger className="w-20" id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}

export default function PaginationPage() {
  return (
    <ComponentPage slug="pagination">
      <Example name="Demo" docs="pagination-demo">
        <PaginationDemo />
      </Example>
      <Example name="Simple" docs="pagination-simple">
        <PaginationSimple />
      </Example>
      <Example name="Icons Only" docs="pagination-icons-only">
        <PaginationIconsOnly />
      </Example>
      <Example name="Ellipsis">
        <Pagination>
          <PaginationContent>
            <PageLinks pages={[1]} active={5} />
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PageLinks pages={[4, 5, 6]} active={5} />
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PageLinks pages={[10]} active={5} />
          </PaginationContent>
        </Pagination>
      </Example>
      <Example name="Large Numbers">
        <Pagination>
          <PaginationContent>
            <PageLinks pages={[98, 99, 100, 101, 102]} active={100} />
          </PaginationContent>
        </Pagination>
      </Example>
      <Example
        name="Icon Controls"
        noCounterpart="shadcn/ui's previous and next links always carry a label, and it has no first or last page link."
      />
    </ComponentPage>
  );
}
