import { SettingsNavigation } from "@/components/settings/settings-navigation";
import "./settings-navigation.css";

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return <>
    <SettingsNavigation />
    {children}
  </>;
}
