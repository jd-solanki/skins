import { ComponentPage, Example } from "@/components/example";
import { Input } from "@/components/ui/input";

export default function InputPage() {
  return (
    <ComponentPage slug="input">
      <Example name="Default">
        <Input placeholder="Enter text" />
      </Example>
      <Example name="With Value">
        <Input defaultValue="shadcn" aria-label="Username" />
      </Example>
      <Example name="Password">
        <Input type="password" defaultValue="secret" aria-label="Password" />
      </Example>
      <Example name="File">
        <Input type="file" aria-label="Picture" />
      </Example>
      <Example name="Width">
        <Input className="max-w-48" placeholder="Search..." />
      </Example>
      <Example name="Disabled">
        <div className="flex flex-col gap-2">
          <Input placeholder="Email" disabled />
          <Input defaultValue="m@example.com" aria-label="Email" disabled />
        </div>
      </Example>
      <Example name="Invalid">
        <div className="flex flex-col gap-2">
          <Input placeholder="Error" aria-invalid />
          <Input defaultValue="m@example" aria-label="Email" aria-invalid />
        </div>
      </Example>
      <Example
        name="With Icon"
        noCounterpart="shadcn/ui's Input takes no icon. Its Input Group, a separate component, adds one."
      />
      <Example name="Size" noCounterpart="shadcn/ui's Input has one size, Nuxt UI's md." />
    </ComponentPage>
  );
}
