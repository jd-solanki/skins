import { accordion } from "./ui/accordion";
import { alert } from "./ui/alert";
import { avatar } from "./ui/avatar";
import { avatarGroup } from "./ui/avatar-group";
import { badge } from "./ui/badge";
import { button } from "./ui/button";
import { card } from "./ui/card";
import { checkbox } from "./ui/checkbox";
import { dropdownMenu } from "./ui/dropdown-menu";
import { input } from "./ui/input";
import { modal } from "./ui/modal";
import { radioGroup } from "./ui/radio-group";
import { select } from "./ui/select";
import { separator } from "./ui/separator";
import { skeleton } from "./ui/skeleton";
import { slider } from "./ui/slider";
import { switchTheme } from "./ui/switch";
import { table } from "./ui/table";
import { tabs } from "./ui/tabs";
import { textarea } from "./ui/textarea";
import { tooltip } from "./ui/tooltip";

export default defineAppConfig({
  ui: {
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
    button,
    card,
    checkbox,
    dropdownMenu,
    input,
    modal,
    radioGroup,
    select,
    separator,
    skeleton,
    slider,
    switch: switchTheme,
    table,
    tabs,
    textarea,
    tooltip,
  },
});
