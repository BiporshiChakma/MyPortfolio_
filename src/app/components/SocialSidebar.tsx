import {
  FaLinkedinIn,
  FaFacebookF,
  FaGithub,
  FaXTwitter,
} from "react-icons/fa6";

const socialLinks = [
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/biporshi-chakma/",
    label: "LinkedIn",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/",
    label: "Facebook",
  },
  {
    icon: FaGithub,
    href: "https://github.com/BiporshiChakma",
    label: "GitHub",
  },
  {
    icon: FaXTwitter,
    href: "https://x.com/",
    label: "Twitter",
  },
];

export default function SocialSidebar() {
  return (
    <aside className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-5 rounded-r-xl bg-white px-4 py-5 shadow-xl md:flex">
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-purple-600 transition duration-300 hover:bg-purple-600 hover:text-white"
          >
            <Icon size={23} />
          </a>
        );
      })}
    </aside>
  );
}