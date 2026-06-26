import { InstagramIcon, TelegramIcon, XIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

const SOCIALS = [
  {
    label: "DevWeb3Jogja di X",
    href: "https://x.com/devweb3jogja",
    Icon: XIcon,
  },
  {
    label: "DevWeb3Jogja di Instagram",
    href: "https://www.instagram.com/devweb3jogja",
    Icon: InstagramIcon,
  },
  {
    label: "DevWeb3Jogja di Telegram",
    href: "https://t.me/devweb3jogja",
    Icon: TelegramIcon,
  },
]

export function Socials() {
  return (
    <>
      {SOCIALS.map(({ label, href, Icon }) => (
        <Button key={label} asChild variant="outline" size="icon">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
          >
            <Icon />
          </a>
        </Button>
      ))}
    </>
  )
}

export default Socials
