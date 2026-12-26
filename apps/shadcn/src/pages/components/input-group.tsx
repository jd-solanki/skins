import {
  IconBrandJavascript,
  IconCopy,
  IconCornerDownLeft,
  IconRefresh,
} from "@tabler/icons-react";
import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  CreditCardIcon,
  EyeOffIcon,
  FileCodeIcon,
  InfoIcon,
  LoaderIcon,
  MailIcon,
  MoreHorizontalIcon,
  SearchIcon,
  StarIcon,
} from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { Spinner } from "@/components/ui/spinner";
import { InputGroupButtonExample } from "@/examples/input-group/input-group-button";
import { InputGroupCustom } from "@/examples/input-group/input-group-custom";

export default function InputGroupPage() {
  return (
    <ComponentPage slug="input-group">
      <Example name="Demo" docs="input-group-demo">
        <InputGroup className="max-w-xs">
          <InputGroupInput placeholder="Search..." />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
        </InputGroup>
      </Example>
      <Example name="inline-start" docs="input-group-inline-start">
        <Field className="max-w-sm">
          <FieldLabel htmlFor="inline-start-input">Input</FieldLabel>
          <InputGroup>
            <InputGroupInput id="inline-start-input" placeholder="Search..." />
            <InputGroupAddon align="inline-start">
              <SearchIcon className="text-muted-foreground" />
            </InputGroupAddon>
          </InputGroup>
          <FieldDescription>Icon positioned at the start.</FieldDescription>
        </Field>
      </Example>
      <Example name="inline-end" docs="input-group-inline-end">
        <Field className="max-w-sm">
          <FieldLabel htmlFor="inline-end-input">Input</FieldLabel>
          <InputGroup>
            <InputGroupInput id="inline-end-input" type="password" placeholder="Enter password" />
            <InputGroupAddon align="inline-end">
              <EyeOffIcon />
            </InputGroupAddon>
          </InputGroup>
          <FieldDescription>Icon positioned at the end.</FieldDescription>
        </Field>
      </Example>
      <Example name="block-start" docs="input-group-block-start">
        <FieldGroup className="max-w-sm">
          <Field>
            <FieldLabel htmlFor="block-start-input">Input</FieldLabel>
            <InputGroup className="h-auto">
              <InputGroupInput id="block-start-input" placeholder="Enter your name" />
              <InputGroupAddon align="block-start">
                <InputGroupText>Full Name</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            <FieldDescription>Header positioned above the input.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="block-start-textarea">Textarea</FieldLabel>
            <InputGroup>
              <InputGroupTextarea
                id="block-start-textarea"
                placeholder="console.log('Hello, world!');"
                className="font-mono text-sm"
              />
              <InputGroupAddon align="block-start">
                <FileCodeIcon className="text-muted-foreground" />
                <InputGroupText className="font-mono">script.js</InputGroupText>
                <InputGroupButton size="icon-xs" className="ml-auto">
                  <CopyIcon />
                  <span className="sr-only">Copy</span>
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldDescription>Header positioned above the textarea.</FieldDescription>
          </Field>
        </FieldGroup>
      </Example>
      <Example name="block-end" docs="input-group-block-end">
        <FieldGroup className="max-w-sm">
          <Field>
            <FieldLabel htmlFor="block-end-input">Input</FieldLabel>
            <InputGroup className="h-auto">
              <InputGroupInput id="block-end-input" placeholder="Enter amount" />
              <InputGroupAddon align="block-end">
                <InputGroupText>USD</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            <FieldDescription>Footer positioned below the input.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="block-end-textarea">Textarea</FieldLabel>
            <InputGroup>
              <InputGroupTextarea id="block-end-textarea" placeholder="Write a comment..." />
              <InputGroupAddon align="block-end">
                <InputGroupText>0/280</InputGroupText>
                <InputGroupButton variant="default" size="sm" className="ml-auto">
                  Post
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldDescription>Footer positioned below the textarea.</FieldDescription>
          </Field>
        </FieldGroup>
      </Example>
      <Example name="Icon" docs="input-group-icon">
        <div className="grid w-full max-w-sm gap-6">
          <InputGroup>
            <InputGroupInput placeholder="Search..." />
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput type="email" placeholder="Enter your email" />
            <InputGroupAddon>
              <MailIcon />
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
            <InputGroupInput placeholder="Card number" />
            <InputGroupAddon align="inline-end">
              <StarIcon />
              <InfoIcon />
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Text" docs="input-group-text">
        <div className="grid w-full max-w-sm gap-6">
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>$</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput placeholder="0.00" />
            <InputGroupAddon align="inline-end">
              <InputGroupText>USD</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput placeholder="example.com" className="pl-0.5!" />
            <InputGroupAddon align="inline-end">
              <InputGroupText>.com</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput placeholder="Enter your username" />
            <InputGroupAddon align="inline-end">
              <InputGroupText>@company.com</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupTextarea placeholder="Enter your message" />
            <InputGroupAddon align="block-end">
              <InputGroupText className="text-xs text-muted-foreground">
                120 characters left
              </InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Button" docs="input-group-button">
        <InputGroupButtonExample />
      </Example>
      <Example name="Kbd" docs="input-group-kbd">
        <InputGroup className="max-w-sm">
          <InputGroupInput placeholder="Search..." />
          <InputGroupAddon>
            <SearchIcon className="text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </Example>
      <Example name="Dropdown" docs="input-group-dropdown">
        <div className="grid w-full max-w-sm gap-4">
          <InputGroup>
            <InputGroupInput placeholder="Enter file name" />
            <InputGroupAddon align="inline-end">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<InputGroupButton variant="ghost" aria-label="More" size="icon-xs" />}
                >
                  <MoreHorizontalIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" sideOffset={8} alignOffset={-4}>
                  <DropdownMenuGroup>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuItem>Copy path</DropdownMenuItem>
                    <DropdownMenuItem>Open location</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput placeholder="Enter search query" />
            <InputGroupAddon align="inline-end">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<InputGroupButton variant="ghost" className="pr-1.5! text-xs" />}
                >
                  Search In... <ChevronDownIcon className="size-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" sideOffset={8} alignOffset={-4}>
                  <DropdownMenuGroup>
                    <DropdownMenuItem>Documentation</DropdownMenuItem>
                    <DropdownMenuItem>Blog Posts</DropdownMenuItem>
                    <DropdownMenuItem>Changelog</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Spinner" docs="input-group-spinner">
        <div className="grid w-full max-w-sm gap-4">
          <InputGroup>
            <InputGroupInput placeholder="Searching..." />
            <InputGroupAddon align="inline-end">
              <Spinner />
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput placeholder="Processing..." />
            <InputGroupAddon>
              <Spinner />
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput placeholder="Saving changes..." />
            <InputGroupAddon align="inline-end">
              <InputGroupText>Saving...</InputGroupText>
              <Spinner />
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput placeholder="Refreshing data..." />
            <InputGroupAddon>
              <LoaderIcon className="animate-spin" />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <InputGroupText className="text-muted-foreground">Please wait...</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Textarea" docs="input-group-textarea">
        <div className="grid w-full max-w-md gap-4">
          <InputGroup>
            <InputGroupTextarea
              id="textarea-code-32"
              placeholder="console.log('Hello, world!');"
              className="min-h-[200px]"
            />
            <InputGroupAddon align="block-end" className="border-t">
              <InputGroupText>Line 1, Column 1</InputGroupText>
              <InputGroupButton size="sm" className="ml-auto" variant="default">
                Run <IconCornerDownLeft />
              </InputGroupButton>
            </InputGroupAddon>
            <InputGroupAddon align="block-start" className="border-b">
              <InputGroupText className="font-mono font-medium">
                <IconBrandJavascript />
                script.js
              </InputGroupText>
              <InputGroupButton className="ml-auto" size="icon-xs">
                <IconRefresh />
              </InputGroupButton>
              <InputGroupButton variant="ghost" size="icon-xs">
                <IconCopy />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Example>
      <Example name="Custom Input" docs="input-group-custom">
        <InputGroupCustom />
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
      <Example name="Textarea With Icon">
        <InputGroup className="max-w-sm">
          <InputGroupTextarea placeholder="Ask anything" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </Example>
      <Example name="Size" noCounterpart="shadcn/ui's Input Group has one size, Nuxt UI's md." />
    </ComponentPage>
  );
}
