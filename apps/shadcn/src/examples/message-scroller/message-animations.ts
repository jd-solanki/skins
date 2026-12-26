export interface MessageAnimation {
  id: string;
  name: string;
  /** Where the message starts. It ends as it is drawn. */
  from: Keyframe;
  timing: KeyframeAnimationOptions;
}

const easeOut = "cubic-bezier(0.16, 1, 0.3, 1)";
const spring = "cubic-bezier(0.34, 1.4, 0.64, 1)";

export const MESSAGE_ANIMATIONS = {
  fade: {
    id: "fade",
    name: "Fade",
    from: { opacity: 0 },
    timing: { duration: 220, easing: "ease-out" },
  },
  "slide-up": {
    id: "slide-up",
    name: "Slide Up",
    from: { opacity: 0, translate: "0 10px" },
    timing: { duration: 260, easing: easeOut },
  },
  "slide-side": {
    id: "slide-side",
    name: "Slide Side",
    from: { opacity: 0, translate: "18px 0" },
    timing: { duration: 280, easing: easeOut },
  },
  pop: {
    id: "pop",
    name: "Pop",
    from: { opacity: 0, scale: 0.94, translate: "0 6px", transformOrigin: "100% 100%" },
    timing: { duration: 300, easing: spring },
  },
  "spring-bounce": {
    id: "spring-bounce",
    name: "Spring Bounce",
    from: { opacity: 0, scale: 0.96, translate: "0 12px" },
    timing: { duration: 340, easing: spring },
  },
  "blur-fade": {
    id: "blur-fade",
    name: "Blur Fade",
    from: { opacity: 0, filter: "blur(4px)", translate: "0 6px" },
    timing: { duration: 280, easing: "ease-out" },
  },
  "scale-fade": {
    id: "scale-fade",
    name: "Scale Fade",
    from: { opacity: 0, scale: 0.98 },
    timing: { duration: 240, easing: "ease-out" },
  },
} as const satisfies Record<string, MessageAnimation>;

export type MessageAnimationId = keyof typeof MESSAGE_ANIMATIONS;

export function animateMessage(element: Element, { from, timing }: MessageAnimation) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  element.animate([from, {}], timing);
}
