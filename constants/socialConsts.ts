import type { IconType } from "react-icons";
import { TbBrandGithub, TbBrandLinkedin, TbBrandX } from "react-icons/tb";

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
    icon: TbBrandLinkedin,
    link: "https://linkedin.com/in/yashkumarsaini",
  },
  {
    icon: TbBrandX,
    link: "https://x.com/Rahul_batra_dev",
  },
];

export default socialLinks;
