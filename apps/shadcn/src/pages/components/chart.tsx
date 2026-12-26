import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";

import { ComponentPage, Example } from "@/components/example";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const visitors = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const browsers = [
  { browser: "Chrome", visitors: 275, fill: "var(--chart-1)" },
  { browser: "Safari", visitors: 200, fill: "var(--chart-2)" },
  { browser: "Firefox", visitors: 187, fill: "var(--chart-3)" },
  { browser: "Edge", visitors: 173, fill: "var(--chart-4)" },
  { browser: "Other", visitors: 90, fill: "var(--chart-5)" },
];

const config = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig;

const months = <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />;

export default function ChartPage() {
  return (
    <ComponentPage slug="chart">
      <Example name="Bar">
        <ChartContainer config={config} className="w-full max-w-md">
          <BarChart data={visitors}>
            <CartesianGrid vertical={false} />
            {months}
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </Example>
      <Example name="No Grid Or Axis">
        <ChartContainer config={config} className="w-full max-w-md">
          <BarChart data={visitors}>
            <XAxis dataKey="month" hide />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </Example>
      <Example name="Y Axis">
        <ChartContainer config={config} className="w-full max-w-md">
          <BarChart data={visitors}>
            <CartesianGrid vertical={false} />
            {months}
            <YAxis tickLine={false} tickMargin={10} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
          </BarChart>
        </ChartContainer>
      </Example>
      <Example name="Legend">
        <ChartContainer config={config} className="w-full max-w-md">
          <BarChart data={visitors}>
            <CartesianGrid vertical={false} />
            {months}
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </Example>
      <Example name="Legend On Top">
        <ChartContainer config={config} className="w-full max-w-md">
          <BarChart data={visitors}>
            <CartesianGrid vertical={false} />
            {months}
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend verticalAlign="top" content={<ChartLegendContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </Example>
      <Example name="Line">
        <ChartContainer config={config} className="w-full max-w-md">
          <LineChart data={visitors} margin={{ left: 12, right: 12 }}>
            <CartesianGrid vertical={false} />
            {months}
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              dataKey="desktop"
              type="monotone"
              stroke="var(--color-desktop)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="mobile"
              type="monotone"
              stroke="var(--color-mobile)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </Example>
      <Example name="Stacked Area">
        <ChartContainer config={config} className="w-full max-w-md">
          <AreaChart data={visitors} margin={{ left: 12, right: 12 }}>
            <CartesianGrid vertical={false} />
            {months}
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="desktop"
              type="monotone"
              stackId="visitors"
              stroke="var(--color-desktop)"
              fill="var(--color-desktop)"
              fillOpacity={0.4}
            />
            <Area
              dataKey="mobile"
              type="monotone"
              stackId="visitors"
              stroke="var(--color-mobile)"
              fill="var(--color-mobile)"
              fillOpacity={0.4}
            />
          </AreaChart>
        </ChartContainer>
      </Example>
      <Example name="Donut">
        <ChartContainer config={{}} className="aspect-square w-full max-w-60">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie data={browsers} dataKey="visitors" nameKey="browser" innerRadius={60} />
          </PieChart>
        </ChartContainer>
      </Example>
      <Example
        name="Radar"
        noCounterpart="Nuxt UI's Chart has four types: line, area, bar and donut. Radar, radial and horizontal bar charts need a TanStack Charts definition written by hand."
      />
      <Example
        name="Tooltip Indicators"
        noCounterpart="shadcn/ui's tooltip marks a series with a dot, a line or a dashed line. Nuxt UI's tooltip has only the dot."
      />
    </ComponentPage>
  );
}
