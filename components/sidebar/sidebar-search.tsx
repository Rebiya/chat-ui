import { FC } from "react"
import { Input } from "../ui/input"

interface SidebarSearchProps {
  placeholder: string
  searchTerm: string
  setSearchTerm: (searchTerm: string) => void
}

export const SidebarSearch: FC<SidebarSearchProps> = ({
  placeholder,
  searchTerm,
  setSearchTerm
}) => {
  return (
    <Input
      placeholder={placeholder}
      value={searchTerm}
      onChange={e => setSearchTerm(e.target.value)}
    />
  )
}