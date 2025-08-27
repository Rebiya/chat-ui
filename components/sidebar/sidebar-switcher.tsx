import { FC } from "react"
import {
  IconBolt,
  IconBooks,
  IconFile,
  IconMessage
} from "@tabler/icons-react"
import { TabsList } from "../ui/tabs"
import { WithTooltip } from "../ui/with-tooltip"
import { ProfileSettings } from "../utility/profile-settings"
import { Button } from "../ui/button"

export const SIDEBAR_ICON_SIZE = 28

interface SidebarSwitcherProps {
  onSwitch: (label: string) => void
}

interface SidebarButtonProps {
  icon: React.ReactNode
  label: string
  onClick: () => void
}

const SidebarButton: FC<SidebarButtonProps> = ({ icon, label, onClick }) => (
  <Button
    variant="ghost"
    className="flex h-12 w-full items-center justify-start gap-2 px-4"
    onClick={onClick}
  >
    {icon}
    <span>{label}</span>
  </Button>
)

export const SidebarSwitcher: FC<SidebarSwitcherProps> = ({ onSwitch }) => {
  return (
    <div className="flex flex-col justify-between border-r-2 pb-5">
      <TabsList className="bg-background grid h-[440px] grid-rows-7 gap-1">
        <SidebarButton
          icon={<IconMessage size={SIDEBAR_ICON_SIZE} />}
          label="Chats"
          onClick={() => onSwitch("chats")}
        />

        <SidebarButton
          icon={<IconFile size={SIDEBAR_ICON_SIZE} />}
          label="History"
          onClick={() => onSwitch("history")}
        />

        <SidebarButton
          icon={<IconBooks size={SIDEBAR_ICON_SIZE} />}
          label="Collections"
          onClick={() => onSwitch("collections")}
        />

        <SidebarButton
          icon={<IconBolt size={SIDEBAR_ICON_SIZE} />}
          label="Tools"
          onClick={() => onSwitch("tools")}
        />
      </TabsList>

      <div className="flex flex-col items-center space-y-4">
        <WithTooltip
          display={<div>Profile Settings</div>}
          trigger={<ProfileSettings />}
        />
      </div>
    </div>
  )
}
