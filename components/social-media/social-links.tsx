import { Button } from "@/components/ui/button"
import { Instagram, Youtube, Facebook, Twitter, Linkedin } from "lucide-react"

interface SocialLinksProps {
  variant?: "default" | "footer"
  size?: "default" | "sm" | "lg"
}

const socialLinks = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com/griots",
    color: "hover:text-pink-500",
  },
  {
    name: "YouTube",
    icon: Youtube,
    url: "https://youtube.com/@griots",
    color: "hover:text-red-500",
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://facebook.com/griots",
    color: "hover:text-blue-600",
  },
  {
    name: "Twitter",
    icon: Twitter,
    url: "https://twitter.com/griots",
    color: "hover:text-sky-500",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/company/griots",
    color: "hover:text-blue-700",
  },
]

export function SocialLinks({ variant = "default", size = "default" }: SocialLinksProps) {
  const iconSize = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5"

  if (variant === "footer") {
    return (
      <div className="flex gap-4">
        {socialLinks.map((social) => {
          const Icon = social.icon
          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-muted-foreground transition-colors ${social.color}`}
              aria-label={social.name}
            >
              <Icon className={iconSize} />
            </a>
          )
        })}
      </div>
    )
  }

  return (
    <div className="flex gap-2">
      {socialLinks.map((social) => {
        const Icon = social.icon
        return (
          <Button key={social.name} variant="outline" size={size === "sm" ? "sm" : "default"} asChild>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors ${social.color}`}
            >
              <Icon className={iconSize} />
              <span className="sr-only">{social.name}</span>
            </a>
          </Button>
        )
      })}
    </div>
  )
}
