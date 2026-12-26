import { ArrowUpDownIcon, ChevronDownIcon, MoreHorizontalIcon } from "lucide-react";
import { type ReactNode, useState } from "react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const payments = [
  { id: "m5gr84i9", status: "Success", email: "ken99@example.com", amount: 316 },
  { id: "3u1reuv4", status: "Success", email: "abe45@example.com", amount: 242 },
  { id: "derv1ws0", status: "Processing", email: "monserrat44@example.com", amount: 837 },
  { id: "5kma53ae", status: "Failed", email: "silas22@example.com", amount: 874 },
];
type Payment = (typeof payments)[number];

interface DataTableProps {
  data?: Payment[];
  selectable?: boolean;
  defaultSelected?: string[];
  sortable?: boolean;
  actions?: boolean;
  children?: (selectedCount: number) => ReactNode;
}

function DataTable({
  data = payments,
  selectable = false,
  defaultSelected = [],
  sortable = false,
  actions = false,
  children,
}: DataTableProps) {
  const [selected, setSelected] = useState(defaultSelected);
  const [ascending, setAscending] = useState<boolean>();
  const rows =
    ascending === undefined
      ? data
      : data.toSorted((a, b) => a.email.localeCompare(b.email) * (ascending ? 1 : -1));
  const allSelected = rows.length > 0 && selected.length === rows.length;

  return (
    <>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {selectable && (
                <TableHead>
                  <Checkbox
                    aria-label="Select all"
                    checked={allSelected}
                    indeterminate={selected.length > 0 && !allSelected}
                    onCheckedChange={(checked) =>
                      setSelected(checked ? rows.map(({ id }) => id) : [])
                    }
                  />
                </TableHead>
              )}
              <TableHead>Status</TableHead>
              <TableHead>
                {sortable ? (
                  <Button variant="ghost" onClick={() => setAscending(ascending !== true)}>
                    Email
                    <ArrowUpDownIcon data-icon="inline-end" />
                  </Button>
                ) : (
                  "Email"
                )}
              </TableHead>
              <TableHead className="text-right">Amount</TableHead>
              {actions && <TableHead />}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(({ id, status, email, amount }) => (
              <TableRow key={id} data-state={selected.includes(id) ? "selected" : undefined}>
                {selectable && (
                  <TableCell>
                    <Checkbox
                      aria-label="Select row"
                      checked={selected.includes(id)}
                      onCheckedChange={(checked) =>
                        setSelected(
                          checked ? [...selected, id] : selected.filter((other) => other !== id),
                        )
                      }
                    />
                  </TableCell>
                )}
                <TableCell>{status}</TableCell>
                <TableCell>{email}</TableCell>
                <TableCell className="text-right font-medium">{`$${amount}.00`}</TableCell>
                {actions && (
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-xs" aria-label="Open menu" />}
                      >
                        <MoreHorizontalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuGroup>
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>Copy payment ID</DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>View customer</DropdownMenuItem>
                        <DropdownMenuItem>View payment details</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                )}
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {children?.(selected.length)}
    </>
  );
}

export default function DataTablePage() {
  return (
    <ComponentPage slug="data-table">
      <Example name="Default">
        <DataTable />
      </Example>
      <Example name="Row Selection">
        <DataTable selectable defaultSelected={["3u1reuv4"]} />
      </Example>
      <Example name="All Rows Selected">
        <DataTable selectable defaultSelected={payments.map(({ id }) => id)} />
      </Example>
      <Example name="Sorting">
        <DataTable sortable />
      </Example>
      <Example name="Row Actions">
        <DataTable actions />
      </Example>
      <Example name="Empty">
        <DataTable data={[]} />
      </Example>
      <Example name="Toolbar And Pagination">
        <div className="flex items-center py-4">
          <Input placeholder="Filter emails..." className="max-w-sm" />
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" className="ml-auto" />}>
              Columns <ChevronDownIcon data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuCheckboxItem checked>Status</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Email</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <DataTable selectable>
          {(selectedCount) => (
            <div className="flex items-center justify-end gap-2 py-4">
              <div className="flex-1 text-sm text-muted-foreground" data-slot="selection-count">
                {`${selectedCount} of ${payments.length} row(s) selected.`}
              </div>
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          )}
        </DataTable>
      </Example>
      <Example
        name="Pinned Column"
        noCounterpart="shadcn/ui's Table has no look for a pinned column."
      />
    </ComponentPage>
  );
}
