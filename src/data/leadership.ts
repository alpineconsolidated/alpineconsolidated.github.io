import type { ImageMetadata } from "astro";
import elan from "../assets/images/elan.svg";
import marcel from "../assets/images/marcel.svg";
import tom from "../assets/images/tom.svg";

export interface Leader {
  image: ImageMetadata;
  pathOffset: string;
  name: string;
  position: string;
  description: string;
}

export const leaders: Leader[] = [
  {
    image: elan,
    pathOffset: "-13rem",
    name: "Elan Blutinger",
    position: "Founder & CEO",
    description:
      "Elan founded Alpine in 1996. Through Alpine he subsequently founded, built and IPO’d multiple public technology and travel companies. He is a former Director of Great Wolf Resorts, Hotels.com, and Chairman/CEO of AudioNow Holdings, his most recent tech exit. Elan is an entrepreneur, investor, and speaks 5 languages.",
  },
  {
    image: marcel,
    pathOffset: "-17rem",
    name: "Marcel Barbulescu",
    position: "Chief Strategy Officer",
    description:
      "Marcel is a leading and recognized technologist in the field of AI, software engineering, and telecommunications. He is the recipient of multiple awards on the use of Artificial Intelligence (AI) and learning agents for security and military applications. Marcel has a M.Sc. in Computer Science from George Mason University.",
  },
  {
    image: tom,
    pathOffset: "-24rem",
    name: "Tom Isaacson",
    position: "Chief IP Legal Counsel",
    description:
      "Tom is an equity shareholder at Polsinelli P.C. He understands the intricacies associated with new technologies, and provides clients with effective patent management and protection. Tom focuses on patent and trademark prosecution and litigation, and serves a range of clients, including Fortune 100 companies to start-ups. He is the named inventor on 18 patents.",
  },
];
