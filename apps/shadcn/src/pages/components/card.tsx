import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const cover =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23888'/%3E%3C/svg%3E";

export default function CardPage() {
  return (
    <ComponentPage slug="card">
      <Example name="Default">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Scheduled reports</CardTitle>
            <CardDescription>Weekly snapshots. No more manual exports.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Send key metrics to channels or to specific teammates.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Set up scheduled reports</Button>
          </CardFooter>
        </Card>
      </Example>
      <Example name="Title Only">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Scheduled reports</CardTitle>
          </CardHeader>
        </Card>
      </Example>
      <Example name="Content Only">
        <Card className="w-full max-w-sm">
          <CardContent>
            <p>Send key metrics to channels or to specific teammates.</p>
          </CardContent>
        </Card>
      </Example>
      <Example name="With Borders">
        <Card className="w-full max-w-sm">
          <CardHeader className="border-b">
            <CardTitle>Scheduled reports</CardTitle>
            <CardDescription>Weekly snapshots. No more manual exports.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Send key metrics to channels or to specific teammates.</p>
          </CardContent>
          <CardFooter className="border-t">
            <Button variant="outline">See what's new</Button>
          </CardFooter>
        </Card>
      </Example>
      <Example name="Edge To Edge">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Terms of Service</CardTitle>
            <CardDescription>Review the terms before accepting the agreement.</CardDescription>
          </CardHeader>
          <CardContent className="-mb-(--card-spacing)">
            <div className="-mx-(--card-spacing) border-t px-(--card-spacing) py-4 leading-relaxed">
              <p>These terms govern your use of the workspace and its shared documents.</p>
            </div>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline">Decline</Button>
            <Button>Accept</Button>
          </CardFooter>
        </Card>
      </Example>
      <Example name="Image">
        <Card className="w-full max-w-sm">
          <img src={cover} alt="Event cover" className="aspect-video w-full object-cover" />
          <CardContent>
            <p>A practical talk on component APIs, accessibility, and shipping faster.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full">View Event</Button>
          </CardFooter>
        </Card>
      </Example>
      <Example name="Custom Spacing">
        <Card className="w-full max-w-sm [--card-spacing:--spacing(8)]">
          <CardHeader>
            <CardTitle>Scheduled reports</CardTitle>
            <CardDescription>Weekly snapshots. No more manual exports.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Send key metrics to channels or to specific teammates.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Set up scheduled reports</Button>
          </CardFooter>
        </Card>
      </Example>
      <Example name="Small" noCounterpart="Nuxt UI's Card has no size prop.">
        <Card size="sm" className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Scheduled reports</CardTitle>
            <CardDescription>Weekly snapshots. No more manual exports.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Send key metrics to channels or to specific teammates.</p>
          </CardContent>
        </Card>
      </Example>
      <Example
        name="With Action"
        noCounterpart="Nuxt UI's Card has no action slot, and its header slot replaces the title and the description."
      >
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Login to your account</CardTitle>
            <CardDescription>Enter your email below to login</CardDescription>
            <CardAction>
              <Button variant="link">Sign Up</Button>
            </CardAction>
          </CardHeader>
        </Card>
      </Example>
    </ComponentPage>
  );
}
