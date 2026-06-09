import type { IconType } from "react-icons";
import {
  TbBrandGithub,
  TbBrandLinkedin,
  TbBrandX,
  TbBrandLeetcode,
  TbBrandYoutube,
} from "react-icons/tb";

type SocialLink = {
  icon: IconType;
  link: string;
};

const socialLinks: SocialLink[] = [
  {
    icon: TbBrandGithub,
    link: "https://github.com/rahulbatra-19",
  },
  {
    icon: TbBrandLeetcode,
    link: "https://leetcode.com/u/rahul_batra/",
  },
  {
    icon: TbBrandLinkedin,
    link: "https://www.linkedin.com/in/rahul-batra-739ba6203/",
  },
  {
    icon: TbBrandYoutube,
    link: "https://www.youtube.com/@SheetSyncers",
  },
  {
    icon: TbBrandX,
    link: "https://x.com/Rahul_batra_dev",
  },
];

export default socialLinks;
