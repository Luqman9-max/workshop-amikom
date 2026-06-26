import { MoonIcon, SunIcon } from "@/components/icons"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"

export function ThemeToggle({ className }: Readonly<{ className?: string }>) {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={className}
    >
      <span className="relative inline-flex size-5 items-center justify-center">
        <SunIcon className="absolute size-5 scale-100 rotate-0 transition-all duration-500 dark:scale-0 dark:rotate-90" />
        <MoonIcon className="absolute size-5 scale-0 -rotate-90 transition-all duration-500 dark:scale-100 dark:rotate-0" />
      </span>
    </Button>
  )
}

export default ThemeToggle
