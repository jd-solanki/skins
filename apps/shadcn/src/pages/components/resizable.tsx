import { ComponentPage, Example } from "@/components/example";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

function PanelText({ children }: { children: string }) {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <span className="font-semibold">{children}</span>
    </div>
  );
}

export default function ResizablePage() {
  return (
    <ComponentPage slug="resizable">
      <Example name="Default">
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
      </Example>
      <Example name="With Handle">
        <div className="h-50 max-w-sm">
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
            <ResizablePanel defaultSize="25%">
              <PanelText>Sidebar</PanelText>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="75%">
              <PanelText>Content</PanelText>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </Example>
      <Example name="Vertical">
        <div className="h-50 max-w-sm">
          <ResizablePanelGroup orientation="vertical" className="rounded-lg border">
            <ResizablePanel defaultSize="25%">
              <PanelText>Header</PanelText>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="75%">
              <PanelText>Content</PanelText>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </Example>
      <Example name="Nested">
        <div className="h-50 max-w-sm">
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
            <ResizablePanel defaultSize="50%">
              <PanelText>One</PanelText>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="50%">
              <ResizablePanelGroup orientation="vertical">
                <ResizablePanel defaultSize="25%">
                  <PanelText>Two</PanelText>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize="75%">
                  <PanelText>Three</PanelText>
                </ResizablePanel>
              </ResizablePanelGroup>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </Example>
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
