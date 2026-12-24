import { Youtube, Instagram, Twitter, Mail } from "lucide-react";
import { SiTiktok, SiDiscord } from "react-icons/si";
import { Link } from "wouter";

const pages = [
  { href: "/take-part", label: "Take part" },
  { href: "/ideas", label: "Ideas" },
  { href: "/transmissions", label: "Transmissions" },
  { href: "/support", label: "Support Vonguul" },
];

interface SocialLink {
  icon: typeof Youtube | typeof SiTiktok;
  href: string;
  label: string;
}

export default function SocialFooter() {
  const socialLinks: SocialLink[] = [
    { icon: Youtube, href: "https://www.youtube.com/@offbahrvonguul", label: "YouTube" },
    { icon: Instagram, href: "https://www.instagram.com/offbahr/", label: "Instagram" },
    { icon: Twitter, href: "https://x.com/OffbahrV", label: "Twitter" },
    { icon: SiTiktok, href: "http://tiktok.com/@offbahrvonguul", label: "TikTok" },
    { icon: SiDiscord, href: "https://discord.gg/z5AJnTgkEt", label: "Discord" },
    { icon: Mail, href: "mailto:offbahr@vonguul.com", label: "Email" },
  ];

  const handleSocialClick = (label: string, href: string) => {
    console.log(`${label} clicked`);
    if (href !== "#") {
      window.open(href, '_blank');
    }
  };

  return (
    <footer className="py-12 bg-black dark:bg-black border-t border-primary">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-center gap-6 mb-8">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <button
                key={social.label}
                onClick={() => handleSocialClick(social.label, social.href)}
                className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-primary text-primary hover-elevate active-elevate-2 transition-all duration-200 hover:scale-110"
                aria-label={social.label}
                data-testid={`button-social-${social.label.toLowerCase()}`}
              >
                <Icon className="w-5 h-5" />
              </button>
            );
          })}
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-1 mb-6">
          {pages.map((p) => (
            <Link key={p.href} href={p.href} className="text-white/80 hover:text-primary py-2" data-testid={`link-footer-${p.href.slice(1)}`}>
              {p.label}
            </Link>
          ))}
        </nav>
        <p className="text-center text-white/60 text-sm" data-testid="text-copyright">
          © 2024 Vonguulian Design. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
