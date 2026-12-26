import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckCircle2Icon,
  CircleAlertIcon,
  InfoIcon,
} from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

function AlertDemo() {
  return (
    <div className="grid w-full max-w-md items-start gap-4">
      <Alert>
        <CheckCircle2Icon />
        <AlertTitle>Payment successful</AlertTitle>
        <AlertDescription>
          Your payment of $29.99 has been processed. A receipt has been sent to your email address.
        </AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertTitle>New feature available</AlertTitle>
        <AlertDescription>
          We&apos;ve added dark mode support. You can enable it in your account settings.
        </AlertDescription>
      </Alert>
    </div>
  );
}

function AlertBasic() {
  return (
    <Alert className="max-w-md">
      <CheckCircle2Icon />
      <AlertTitle>Account updated successfully</AlertTitle>
      <AlertDescription>
        Your profile information has been saved. Changes will be reflected immediately.
      </AlertDescription>
    </Alert>
  );
}

function AlertDestructive() {
  return (
    <Alert variant="destructive" className="max-w-md">
      <AlertCircleIcon />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your payment could not be processed. Please check your payment method and try again.
      </AlertDescription>
    </Alert>
  );
}

function AlertActionExample() {
  return (
    <Alert className="max-w-md">
      <AlertTitle>Dark mode is now available</AlertTitle>
      <AlertDescription>Enable it under your profile settings to get started.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="default">
          Enable
        </Button>
      </AlertAction>
    </Alert>
  );
}

function AlertColors() {
  return (
    <Alert className="max-w-md border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50">
      <AlertTriangleIcon />
      <AlertTitle>Your subscription will expire in 3 days.</AlertTitle>
      <AlertDescription>
        Renew now to avoid service interruption or upgrade to a paid plan to continue using the
        service.
      </AlertDescription>
    </Alert>
  );
}

export default function AlertPage() {
  return (
    <ComponentPage slug="alert">
      <Example name="Demo" docs="alert-demo">
        <AlertDemo />
      </Example>
      <Example name="Basic" docs="alert-basic">
        <AlertBasic />
      </Example>
      <Example name="Destructive" docs="alert-destructive">
        <AlertDestructive />
      </Example>
      <Example name="Action" docs="alert-action">
        <AlertActionExample />
      </Example>
      <Example name="Custom Colors" docs="alert-colors">
        <AlertColors />
      </Example>
      <Example name="Title Only">
        <div className="grid max-w-md items-start gap-4">
          <Alert>
            <InfoIcon />
            <AlertTitle>New feature available</AlertTitle>
          </Alert>
          <Alert>
            <AlertTitle>New feature available</AlertTitle>
          </Alert>
        </div>
      </Example>
      <Example name="Description Only">
        <Alert className="max-w-md">
          <InfoIcon />
          <AlertDescription>You can enable dark mode in your account settings.</AlertDescription>
        </Alert>
      </Example>
      <Example name="With Link">
        <div className="grid max-w-md items-start gap-4">
          <Alert>
            <InfoIcon />
            <AlertTitle>
              Read the <a href="#title">release notes</a>
            </AlertTitle>
            <AlertDescription>
              <p>Dark mode is now available.</p>
              <p>
                Enable it in your <a href="#description">account settings</a>.
              </p>
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>Payment failed</AlertTitle>
            <AlertDescription>
              <p>
                Check your <a href="#destructive">payment method</a>.
              </p>
            </AlertDescription>
          </Alert>
        </div>
      </Example>
      <Example name="Action With Icon">
        <Alert className="max-w-md">
          <InfoIcon />
          <AlertTitle>Dark mode is now available</AlertTitle>
          <AlertAction>
            <Button size="xs" variant="outline">
              Enable
            </Button>
          </AlertAction>
        </Alert>
      </Example>
    </ComponentPage>
  );
}
