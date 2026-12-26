import { CircleAlertIcon, CircleCheckIcon, InfoIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function AlertPage() {
  return (
    <ComponentPage slug="alert">
      <Example name="Default">
        <div className="max-w-md">
          <Alert>
            <CircleCheckIcon />
            <AlertTitle>Account updated successfully</AlertTitle>
            <AlertDescription>
              Your profile information has been saved. Changes will be reflected immediately.
            </AlertDescription>
          </Alert>
        </div>
      </Example>
      <Example name="Destructive">
        <div className="max-w-md">
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>Payment failed</AlertTitle>
            <AlertDescription>
              Your payment could not be processed. Please check your payment method and try again.
            </AlertDescription>
          </Alert>
        </div>
      </Example>
      <Example name="Without Icon">
        <div className="max-w-md">
          <Alert>
            <AlertTitle>New feature available</AlertTitle>
            <AlertDescription>You can enable dark mode in your account settings.</AlertDescription>
          </Alert>
        </div>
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
        <div className="max-w-md">
          <Alert>
            <InfoIcon />
            <AlertDescription>You can enable dark mode in your account settings.</AlertDescription>
          </Alert>
        </div>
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
      <Example name="Action">
        <div className="grid max-w-md items-start gap-4">
          <Alert>
            <AlertTitle>Dark mode is now available</AlertTitle>
            <AlertDescription>
              Enable it under your profile settings to get started.
            </AlertDescription>
            <AlertAction>
              <Button size="xs">Enable</Button>
            </AlertAction>
          </Alert>
          <Alert>
            <InfoIcon />
            <AlertTitle>Dark mode is now available</AlertTitle>
            <AlertAction>
              <Button size="xs" variant="outline">
                Enable
              </Button>
            </AlertAction>
          </Alert>
        </div>
      </Example>
    </ComponentPage>
  );
}
