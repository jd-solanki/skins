import type { SkinConfig } from "../types";
import { accordion } from "./ui/accordion";
import { alert } from "./ui/alert";
import { avatar } from "./ui/avatar";
import { avatarGroup } from "./ui/avatar-group";
import { badge } from "./ui/badge";
import { banner } from "./ui/banner";
import { breadcrumb } from "./ui/breadcrumb";
import { button } from "./ui/button";
import { calendar } from "./ui/calendar";
import { card } from "./ui/card";
import { carousel } from "./ui/carousel";
import { chart } from "./ui/chart";
import { chatAttachment } from "./ui/chat-attachment";
import { chatMessage } from "./ui/chat-message";
import { chatMessages } from "./ui/chat-messages";
import { chatReasoning } from "./ui/chat-reasoning";
import { chatTool } from "./ui/chat-tool";
import { checkbox } from "./ui/checkbox";
import { checkboxGroup } from "./ui/checkbox-group";
import { collapsible } from "./ui/collapsible";
import { commandPalette } from "./ui/command-palette";
import { contextMenu } from "./ui/context-menu";
import { drawer } from "./ui/drawer";
import { dropdownMenu } from "./ui/dropdown-menu";
import { empty } from "./ui/empty";
import { fieldGroup } from "./ui/field-group";
import { formField } from "./ui/form-field";
import { input } from "./ui/input";
import { inputMenu } from "./ui/input-menu";
import { kbd } from "./ui/kbd";
import { modal } from "./ui/modal";
import { navigationMenu } from "./ui/navigation-menu";
import { pagination } from "./ui/pagination";
import { pinInput } from "./ui/pin-input";
import { popover } from "./ui/popover";
import { progress } from "./ui/progress";
import { radioGroup } from "./ui/radio-group";
import { scrollArea } from "./ui/scroll-area";
import { select } from "./ui/select";
import { selectMenu } from "./ui/select-menu";
import { separator } from "./ui/separator";
import { sidebar } from "./ui/sidebar";
import { skeleton } from "./ui/skeleton";
import { slideover } from "./ui/slideover";
import { slider } from "./ui/slider";
import { splitter } from "./ui/splitter";
import { switchTheme } from "./ui/switch";
import { table } from "./ui/table";
import { tabs } from "./ui/tabs";
import { textarea } from "./ui/textarea";
import { toast } from "./ui/toast";
import { toaster } from "./ui/toaster";
import { toggle } from "./ui/toggle";
import { toggleGroup } from "./ui/toggle-group";
import { tooltip } from "./ui/tooltip";
import { tree } from "./ui/tree";

/** The app config of the skin. The layer applies it; an app that switches looks reads it. */
export const ui = {
  colors: {
    primary: "neutral",
    error: "red",
    neutral: "neutral",
  },
  accordion,
  alert,
  avatar,
  avatarGroup,
  badge,
  banner,
  breadcrumb,
  button,
  calendar,
  card,
  carousel,
  chart,
  chatAttachment,
  chatMessage,
  chatMessages,
  chatReasoning,
  chatTool,
  checkbox,
  checkboxGroup,
  collapsible,
  commandPalette,
  contextMenu,
  drawer,
  dropdownMenu,
  empty,
  fieldGroup,
  formField,
  input,
  inputMenu,
  kbd,
  modal,
  navigationMenu,
  pagination,
  pinInput,
  popover,
  progress,
  radioGroup,
  scrollArea,
  select,
  selectMenu,
  separator,
  sidebar,
  skeleton,
  slideover,
  slider,
  splitter,
  switch: switchTheme,
  table,
  tabs,
  textarea,
  toast,
  toaster,
  toggle,
  toggleGroup,
  tooltip,
  tree,
} satisfies SkinConfig;
