export interface Leader {
  image: string;
  width: number;
  height: number;
  pathOffset: string;
  name: string;
  position: string;
  description: string;
}

export const leaders: Leader[] = [
  {
    "image": "/images/elan.svg",
    "width": 124,
    "height": 180,
    "pathOffset": "-13rem",
    "name": "Elan Blutinger",
    "position": "Founder & CEO",
    "description": "Elan founded Alpine in 1996. Through Alpine he subsequently founded, built and IPO’d multiple public technology and travel companies. He is a former Director of Great Wolf Resorts, Hotels.com, and Chairman/CEO of AudioNow Holdings his most recent tech exit. Elan is an entrepreneur, investor, and speaks 5 languages."
  },
  {
    "image": "/images/marcel.svg",
    "width": 194,
    "height": 180,
    "pathOffset": "-17rem",
    "name": "Marcel Barbulescu",
    "position": "Chief Strategy Officer",
    "description": "Marcel is a leading and recognized technologist in the field of AI, software engineering, and telecommunications. He is the recipient of multiple awards on the use of Artificial Intelligence (AI) and learning agents for security and military applications. Marcel has a M.Sc. in Computer Science from George Mason University."
  },
  {
    "image": "/images/tom.svg",
    "width": 148,
    "height": 178,
    "pathOffset": "-24rem",
    "name": "Tom Isaacson",
    "position": "Chief IP Legal Counsel",
    "description": "Tom is an equity shareholder at Polsinelli P.C. He understands the intricacies associated with new technologies, and provides clients with effective patent management and protection. Tom focuses on patent and trademark prosecution and litigation, and serves a range of clients, including Fortune 100 companies to start-ups. He is the named inventor on 18 patents."
  }
];
