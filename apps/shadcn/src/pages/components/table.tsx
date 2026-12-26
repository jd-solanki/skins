import { MoreHorizontalIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  { invoice: "INV001", status: "Paid", method: "Credit Card", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", method: "Bank Transfer", amount: "$350.00" },
];

function InvoiceHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead className="w-[100px]">Invoice</TableHead>
        <TableHead>Status</TableHead>
        <TableHead>Method</TableHead>
        <TableHead className="text-right">Amount</TableHead>
      </TableRow>
    </TableHeader>
  );
}

function InvoiceBody({ selected }: { selected?: string }) {
  return (
    <TableBody>
      {invoices.map(({ invoice, status, method, amount }) => (
        <TableRow key={invoice} data-state={invoice === selected ? "selected" : undefined}>
          <TableCell className="font-medium">{invoice}</TableCell>
          <TableCell>{status}</TableCell>
          <TableCell>{method}</TableCell>
          <TableCell className="text-right">{amount}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
}

export default function TablePage() {
  return (
    <ComponentPage slug="table">
      <Example name="Default">
        <Table>
          <InvoiceHeader />
          <InvoiceBody />
        </Table>
      </Example>
      <Example name="Caption">
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <InvoiceHeader />
          <InvoiceBody />
        </Table>
      </Example>
      <Example name="Footer">
        <Table>
          <InvoiceHeader />
          <InvoiceBody />
          <TableFooter>
            <TableRow>
              <TableCell>Total</TableCell>
              <TableCell />
              <TableCell />
              <TableCell className="text-right">$750.00</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Example>
      <Example name="Selected">
        <Table>
          <InvoiceHeader />
          <InvoiceBody selected="INV002" />
        </Table>
      </Example>
      <Example name="Actions">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map(({ invoice, amount }) => (
              <TableRow key={invoice}>
                <TableCell className="font-medium">{invoice}</TableCell>
                <TableCell>{amount}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" aria-label="Open menu">
                    <MoreHorizontalIcon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Example>
      <Example name="Empty">
        <Table>
          <InvoiceHeader />
          <TableBody>
            <TableRow>
              <TableCell colSpan={4} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Example>
      <Example name="Scrollable">
        <div className="max-w-60">
          <Table>
            <InvoiceHeader />
            <InvoiceBody />
          </Table>
        </div>
      </Example>
      <Example
        name="Footer Spanning Columns"
        noCounterpart="Nuxt UI's Table sets a column span on body cells only."
      >
        <Table>
          <InvoiceHeader />
          <InvoiceBody />
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell className="text-right">$750.00</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Example>
      <Example name="Sticky Header" noCounterpart="shadcn/ui's Table has no sticky header." />
      <Example name="Loading" noCounterpart="shadcn/ui's Table has no loading state." />
    </ComponentPage>
  );
}
