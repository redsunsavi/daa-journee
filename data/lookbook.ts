import { img } from "./images";

export type LookbookItem = {
  id: string;
  src: string;
  title: string;
  span: "tall" | "wide" | "regular";
};

export const LOOKBOOK: LookbookItem[] = [
  { id: "lb1", title: "Капсула 01", src: img("lb-01", 900, 1300), span: "tall" },
  { id: "lb2", title: "Капсула 02", src: img("lb-02", 900, 900), span: "regular" },
  { id: "lb3", title: "Капсула 03", src: img("lb-03", 1200, 900), span: "wide" },
  { id: "lb4", title: "Капсула 04", src: img("lb-04", 900, 1300), span: "tall" },
  { id: "lb5", title: "Капсула 05", src: img("lb-05", 900, 900), span: "regular" },
  { id: "lb6", title: "Капсула 06", src: img("lb-06", 900, 1100), span: "regular" },
  { id: "lb7", title: "Капсула 07", src: img("lb-07", 1200, 900), span: "wide" },
  { id: "lb8", title: "Капсула 08", src: img("lb-08", 900, 1300), span: "tall" },
  { id: "lb9", title: "Капсула 09", src: img("lb-09", 900, 900), span: "regular" },
  { id: "lb10", title: "Капсула 10", src: img("lb-10", 900, 1100), span: "regular" },
  { id: "lb11", title: "Капсула 11", src: img("lb-11", 1200, 900), span: "wide" },
  { id: "lb12", title: "Капсула 12", src: img("lb-12", 900, 1300), span: "tall" }
];
