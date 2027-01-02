import { Button } from "@notedeck/components/core/button";
import { Icon } from "@notedeck/components/core/icon";
import { ToolGroup } from "@notedeck/components/core/tool-group";
import { LaptopIcon, MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

export const SettingsPanelTheme = () => {
  const [activeTheme, setActiveTheme] = useState<string>(localStorage.theme || "auto");

  const handleThemeChange = (newTheme: string) => {
    setActiveTheme(newTheme);
    if (newTheme === "auto") {
      localStorage.removeItem("theme");
    } else {
      localStorage.setItem("theme", newTheme);
    }
    window.toggleTheme();
  };

  const themes = [
    { id: "dark", icon: <MoonIcon />, label: "Dark" },
    { id: "light", icon: <SunIcon />, label: "Light" },
    { id: "auto", icon: <LaptopIcon />, label: "System" },
  ];

  return (
    <ToolGroup className="grid grid-cols-[1fr_1fr_1fr]">
      {themes.map((theme) => (
        <Button
          key={theme.id}
          onClick={() => handleThemeChange(theme.id)}
          aria-pressed={theme.id === activeTheme}
          className={twMerge(
            "h-fit max-h-fit flex-col items-center gap-1.5 px-2 py-3",
            theme.id === activeTheme && "border-ui-accent-fg! *:text-ui-accent-fg!",
          )}
        >
          <Icon size="md">{theme.icon}</Icon>
          <span className="text-xs">{theme.label}</span>
        </Button>
      ))}
    </ToolGroup>
  );
};
