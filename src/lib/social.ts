export type SocialNetworkId =
  | "instagram"
  | "facebook"
  | "x"
  | "tiktok"
  | "youtube"
  | "linkedin"
  | "whatsapp";

export interface SocialLinkItem {
  id: SocialNetworkId;
  name: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "instagram",
    name: "Instagram",
    url: "https://www.instagram.com/algosoltech/",
  },
  {
    id: "facebook",
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61596054705360",
  },
  {
    id: "x",
    name: "X",
    url: "https://x.com/algosoltech",
  },
  {
    id: "tiktok",
    name: "TikTok",
    url: "https://www.tiktok.com/@algosoltech?lang=en",
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://www.youtube.com/channel/UCoeQNjYUHX2FoMkrlAENkHA",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/algosol-tech-a4b532449/",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    url: "[ADD URL]",
  },
];

export const ACTIVE_SOCIAL_LINKS = SOCIAL_LINKS.filter(
  (item) => item.url.trim().length > 0 && !item.url.includes("[ADD URL]")
);
