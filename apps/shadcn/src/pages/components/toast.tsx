import { ComponentPage, Example } from "@/components/example";
import { Button } from "@/components/ui/button";
import { toast, Toaster } from "@/components/ui/toast";

/** Keeps a toast open, so it can be measured. */
const timeout = 0;

const types = [
  { type: "success", description: "Event has been created." },
  { type: "info", description: "Arrive 10 minutes before the event." },
  { type: "warning", description: "The event cannot start before 8:00 AM." },
  { type: "error", description: "The event could not be created." },
];

function showUndo() {
  const id = toast.add({
    timeout,
    title: "Event created",
    description: "Sunday, December 3 at 9:00 AM",
    actionProps: { children: "Undo", onClick: () => toast.close(id) },
  });
}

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
      <Example name="Default">
        <Button variant="outline" onClick={showUndo}>
          Show Toast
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
      <Example name="Description Only">
        <Button
          variant="outline"
          onClick={() => toast.add({ timeout, description: "Event has been created." })}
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
      <Example name="Types">
        <div className="flex flex-wrap gap-2">
          {types.map(({ type, description }) => (
            <Button
              key={type}
              variant="outline"
              onClick={() => toast.add({ timeout, type, description })}
            >
              {type}
            </Button>
          ))}
          <Button
            variant="outline"
            onClick={() =>
              toast.promise(new Promise(() => {}), {
                loading: "Creating event…",
                success: "Event created.",
                error: "Could not create event.",
              })
            }
          >
            loading
          </Button>
        </div>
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
