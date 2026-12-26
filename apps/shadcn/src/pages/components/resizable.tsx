import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { ComponentPage, Example } from "@/components/example";

function PanelText({ children }: { children: string }) {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <span className="font-semibold">{children}</span>
    </div>
  );
}

function ResizableDemo() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="max-w-sm rounded-lg border">
      <ResizablePanel defaultSize="50%">
        <div className="flex h-[200px] items-center justify-center p-6">
          <span className="font-semibold">One</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="50%">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="25%">
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold">Two</span>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="75%">
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold">Three</span>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function ResizableVertical() {
  return (
    <ResizablePanelGroup
      orientation="vertical"
      className="min-h-[200px] max-w-sm rounded-lg border"
    >
      <ResizablePanel defaultSize="25%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Header</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="75%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Content</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function ResizableHandleDemo() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-[200px] max-w-sm rounded-lg border"
    >
      <ResizablePanel defaultSize="25%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Sidebar</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="75%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Content</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

export default function ResizablePage() {
  return (
    <ComponentPage slug="resizable">
      <Example name="Demo" docs="resizable-demo">
        <ResizableDemo />
      </Example>
      <Example name="Vertical" docs="resizable-vertical">
        <ResizableVertical />
      </Example>
      <Example name="Handle" docs="resizable-handle">
        <ResizableHandleDemo />
      </Example>
      <Example name="Without Handle">
        <div className="h-50 max-w-sm">
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
            <ResizablePanel defaultSize="50%">
              <PanelText>One</PanelText>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="50%">
              <PanelText>Two</PanelText>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </Example>{" "}
      <Example name="Disabled">
        <div className="h-50 max-w-sm">
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border" disabled>
            <ResizablePanel defaultSize="50%">
              <PanelText>One</PanelText>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="50%">
              <PanelText>Two</PanelText>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </Example>
    </ComponentPage>
  );
}
