import { ComponentPage, Example } from "@/components/example";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

function PageLinks({ pages, active }: { pages: readonly number[]; active: number }) {
  return pages.map((page) => (
    <PaginationItem key={page}>
      <PaginationLink href={`#page-${page}`} isActive={page === active}>
        {page}
      </PaginationLink>
    </PaginationItem>
  ));
}

export default function PaginationPage() {
  return (
    <ComponentPage slug="pagination">
      <Example name="Default">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#page-1" />
            </PaginationItem>
            <PageLinks pages={[1, 2, 3]} active={2} />
            <PaginationItem>
              <PaginationNext href="#page-3" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Example>
      <Example name="Simple">
        <Pagination>
          <PaginationContent>
            <PageLinks pages={[1, 2, 3, 4, 5]} active={2} />
          </PaginationContent>
        </Pagination>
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
