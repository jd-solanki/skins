import { ComponentPage, Example } from "@/components/example";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    value: "billing",
    label: "How does billing work?",
    content:
      "We offer monthly and annual plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups and unlimited team members.",
  },
  {
    value: "security",
    label: "Is my data secure?",
    content:
      "Yes. We use end-to-end encryption and regular third-party security audits. All data is encrypted at rest and in transit.",
  },
  {
    value: "integration",
    label: "What integrations do you support?",
    content:
      "We integrate with popular tools including Slack, Zapier and HubSpot. You can also build your own with our API.",
  },
];

export default function AccordionPage() {
  return (
    <ComponentPage slug="accordion">
      <Example name="Basic">
        <Accordion defaultValue={["billing"]} className="max-w-lg">
          {questions.map(({ value, label, content }) => (
            <AccordionItem key={value} value={value}>
              <AccordionTrigger>{label}</AccordionTrigger>
              <AccordionContent>{content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Example>
      <Example name="Multiple">
        <Accordion multiple defaultValue={["billing", "integration"]} className="max-w-lg">
          {questions.map(({ value, label, content }) => (
            <AccordionItem key={value} value={value}>
              <AccordionTrigger>{label}</AccordionTrigger>
              <AccordionContent>{content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Example>
      <Example name="Borders">
        <Accordion defaultValue={["billing"]} className="max-w-lg rounded-lg border">
          {questions.map(({ value, label, content }) => (
            <AccordionItem key={value} value={value} className="border-b px-4 last:border-b-0">
              <AccordionTrigger>{label}</AccordionTrigger>
              <AccordionContent>{content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Example>
      <Example name="Disabled">
        <Accordion className="max-w-lg">
          {questions.map(({ value, label, content }) => (
            <AccordionItem key={value} value={value} disabled={value === "security"}>
              <AccordionTrigger>{label}</AccordionTrigger>
              <AccordionContent>{content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Example>
      <Example name="Long Label">
        <Accordion defaultValue={["move"]} className="max-w-xs">
          <AccordionItem value="move">
            <AccordionTrigger>
              Can I move my subscription to another workspace after the current billing cycle has
              started?
            </AccordionTrigger>
            <AccordionContent>Yes, from the workspace settings.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Example>
      <Example name="Rich Content">
        <Accordion defaultValue={["shipping"]} className="max-w-lg">
          <AccordionItem value="shipping">
            <AccordionTrigger>What are your shipping options?</AccordionTrigger>
            <AccordionContent>
              <p>We offer standard, express and overnight shipping.</p>
              <p>
                Read the <a href="#shipping">shipping policy</a> for prices.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Example>
    </ComponentPage>
  );
}
