import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "@/components/ui/toast";

function showUndo() {
  const id = toast.add({
    title: "Event created",
    description: "Sunday, December 3 at 9:00 AM",
    actionProps: {
      children: "Undo",
      onClick() {
        toast.close(id);
      },
    },
  });
}

function showPromise() {
  void toast.promise(
    new Promise<{ name: string }>((resolve) => {
      window.setTimeout(() => resolve({ name: "Event" }), 2000);
    }),
    {
      loading: "Creating event…",
      success: (data) => `${data.name} created.`,
      error: "Could not create event.",
    },
  );
}

/** Keeps a toast open, so it can be measured. */
const timeout = 0;

let shown = 0;
/** Toasts of three heights, because a pile gives them all the height of the newest. */
function showNext() {
  const lines = ["Room 1", "Room 2, on the first floor, next to the stairs and the elevator", ""];
  toast.add({ timeout, title: `Event ${shown + 1}`, description: lines[shown % 3] });
  shown++;
}

export default function ToastPage() {
  return (
    <ComponentPage slug="toast">
      <Example name="Demo" docs="toast-demo">
        <Button variant="outline" onClick={showUndo}>
          Show Toast
        </Button>
      </Example>
      <Example name="Types" docs="toast-types">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => toast.add({ description: "Event has been created." })}
          >
            Default
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.add({
                type: "success",
                description: "Event has been created.",
              })
            }
          >
            Success
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.add({
                type: "info",
                description: "Arrive 10 minutes before the event.",
              })
            }
          >
            Info
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.add({
                type: "warning",
                description: "The event cannot start before 8:00 AM.",
              })
            }
          >
            Warning
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.add({
                type: "error",
                description: "The event could not be created.",
                priority: "high",
              })
            }
          >
            Error
          </Button>
        </div>
      </Example>
      <Example name="Promise" docs="toast-promise">
        <Button variant="outline" onClick={showPromise}>
          Create Event
        </Button>
      </Example>
      <Example name="Title Only">
        <Button
          variant="outline"
          onClick={() => toast.add({ timeout, title: "Event has been created." })}
        >
          Show Toast
        </Button>
      </Example>
      <Example name="Long Text">
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              timeout,
              type: "info",
              title: "The event moved to another building at the request of the organizers",
              description:
                "Everyone who accepted the invitation gets an email with the new address and a map.",
            })
          }
        >
          Show Toast
        </Button>
      </Example>
      <Example name="Several">
        <Button variant="outline" onClick={showNext}>
          Show Toast
        </Button>
      </Example>
      <Toaster />
    </ComponentPage>
  );
}
