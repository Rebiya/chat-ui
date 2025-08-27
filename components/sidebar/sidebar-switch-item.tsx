import { FC } from "react"
import { Input } from "../ui/input"

interface SidebarSearchProps {
  label?: string // optional label for placeholder
  searchTerm: string
  setSearchTerm: (value: string) => void
}

export const SidebarSearch: FC<SidebarSearchProps> = ({
  label = "items",
  searchTerm,
  setSearchTerm
}) => {
  return (
    <Input
      placeholder={`Search ${label}...`}
      value={searchTerm}
      onChange={e => setSearchTerm(e.target.value)}
    />
  )
}
