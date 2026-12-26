import { CheckIcon, CopyIcon, CreditCardIcon, MailIcon, SearchIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";

export default function InputGroupPage() {
  return (
    <ComponentPage slug="input-group">
      <Example name="Icon">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <InputGroup>
            <InputGroupInput placeholder="Search..." />
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput placeholder="Card number" />
            <InputGroupAddon>
              <CreditCardIcon />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <CheckIcon />
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput defaultValue="m@example.com" aria-label="Email" />
            <InputGroupAddon align="inline-end">
              <MailIcon />
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Text">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <InputGroup>
            <InputGroupInput placeholder="0.00" />
            <InputGroupAddon>
              <InputGroupText>$</InputGroupText>
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <InputGroupText>USD</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput placeholder="example" />
            <InputGroupAddon>
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <InputGroupText>.company.com</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Button">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <InputGroup>
            <InputGroupInput placeholder="https://x.com/shadcn" />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="Copy">
                <CopyIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput placeholder="Type to search..." />
            <InputGroupAddon align="inline-end">
              <InputGroupButton variant="secondary">Search</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Loading">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <InputGroup>
            <InputGroupInput placeholder="Processing..." />
            <InputGroupAddon>
              <Spinner />
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput placeholder="Searching..." />
            <InputGroupAddon align="inline-end">
              <Spinner />
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Disabled">
        <InputGroup className="max-w-sm" data-disabled="true">
          <InputGroupInput placeholder="Search..." disabled />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <InputGroupText>12 results</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Example>
      <Example name="Invalid">
        <InputGroup className="max-w-sm">
          <InputGroupInput defaultValue="m@example" aria-label="Email" aria-invalid />
          <InputGroupAddon>
            <MailIcon />
          </InputGroupAddon>
        </InputGroup>
      </Example>
      <Example name="Textarea">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <InputGroup>
            <InputGroupTextarea placeholder="Enter your message" />
            <InputGroupAddon align="block-end">
              <InputGroupText>120 characters left</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupTextarea placeholder="console.log('Hello, world!');" />
            <InputGroupAddon align="block-start">
              <InputGroupText>script.js</InputGroupText>
              <InputGroupButton className="ml-auto" size="icon-xs" aria-label="Copy">
                <CopyIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Textarea With Icon">
        <InputGroup className="max-w-sm">
          <InputGroupTextarea placeholder="Ask anything" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </Example>
      <Example
        name="Input With Rows"
        noCounterpart="Nuxt UI's Input places its slots only beside the text, never above or below it."
      >
        <InputGroup className="max-w-sm">
          <InputGroupInput placeholder="Enter amount" />
          <InputGroupAddon align="block-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Example>
      <Example name="Size" noCounterpart="shadcn/ui's Input Group has one size, Nuxt UI's md." />
    </ComponentPage>
  );
}
