import { PlusIcon } from "lucide-react";

import { ComponentPage, Example } from "@/components/example";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";

const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8ecae6"/><circle cx="40" cy="32" r="14" fill="#023047"/><circle cx="40" cy="80" r="28" fill="#023047"/></svg>',
)}`;

const sizes = ["sm", "default", "lg"] as const;

export default function AvatarPage() {
  return (
    <ComponentPage slug="avatar">
      <Example name="Image">
        <Avatar>
          <AvatarImage src={portrait} alt="Ada Lovelace" />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      </Example>
      <Example name="Fallback">
        <Avatar>
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      </Example>
      <Example name="Size">
        <div className="flex flex-wrap items-center gap-2">
          {sizes.map((size) => (
            <Avatar key={size} size={size}>
              <AvatarImage src={portrait} alt="Ada Lovelace" />
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
          ))}
          {sizes.map((size) => (
            <Avatar key={size} size={size}>
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
          ))}
        </div>
      </Example>
      <Example name="Badge">
        <div className="flex flex-wrap items-center gap-2">
          {sizes.map((size) => (
            <Avatar key={size} size={size}>
              <AvatarFallback>AL</AvatarFallback>
              <AvatarBadge />
            </Avatar>
          ))}
        </div>
      </Example>
      <Example name="Badge with Icon">
        <div className="flex flex-wrap items-center gap-2">
          {sizes.map((size) => (
            <Avatar key={size} size={size}>
              <AvatarFallback>AL</AvatarFallback>
              <AvatarBadge>
                <PlusIcon />
              </AvatarBadge>
            </Avatar>
          ))}
        </div>
      </Example>
      <Example name="Group">
        <div className="flex flex-col items-start gap-4">
          {sizes.map((size) => (
            <AvatarGroup key={size}>
              <Avatar size={size}>
                <AvatarImage src={portrait} alt="Ada Lovelace" />
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <Avatar size={size}>
                <AvatarFallback>GH</AvatarFallback>
              </Avatar>
              <Avatar size={size}>
                <AvatarFallback>KJ</AvatarFallback>
              </Avatar>
            </AvatarGroup>
          ))}
        </div>
      </Example>
      <Example name="Group with Badge">
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <Avatar>
            <AvatarFallback>GH</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>KJ</AvatarFallback>
          </Avatar>
        </AvatarGroup>
      </Example>
      <Example name="Group Count">
        <div className="flex flex-col items-start gap-4">
          {sizes.map((size) => (
            <AvatarGroup key={size}>
              <Avatar size={size}>
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <Avatar size={size}>
                <AvatarFallback>GH</AvatarFallback>
              </Avatar>
              <AvatarGroupCount>+2</AvatarGroupCount>
            </AvatarGroup>
          ))}
        </div>
      </Example>
      <Example name="Group Count with Icon">
        <div className="flex flex-col items-start gap-4">
          {sizes.map((size) => (
            <AvatarGroup key={size}>
              <Avatar size={size}>
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <Avatar size={size}>
                <AvatarFallback>GH</AvatarFallback>
              </Avatar>
              <AvatarGroupCount>
                <PlusIcon />
              </AvatarGroupCount>
            </AvatarGroup>
          ))}
        </div>
      </Example>
    </ComponentPage>
  );
}
