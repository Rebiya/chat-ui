"use client"

import { FC, useState } from "react"
import { SidebarCreateButtons } from "./sidebar-create-buttons"
import { SidebarDataList, DataItem } from "./sidebar-data-list"
import { SidebarSearch } from "./sidebar-search"

interface SidebarContentProps {
  contentType: string // Chats, Presets, Tools, etc.
  data: DataItem[]
}

export const SidebarContent: FC<SidebarContentProps> = ({ contentType, data }) => {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredData = data.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Function to render each item
  const renderItem = (item: DataItem) => (
    <div className="p-2 rounded hover:bg-gray-200 cursor-pointer">
      {item.name}
    </div>
  )

  return (
    <div className="flex max-h-[calc(100%-50px)] grow flex-col">
      {/* Create buttons */}
      <div className="mt-2 flex items-center">
        <SidebarCreateButtons />
      </div>

      {/* Search */}
      <div className="mt-2">
        <SidebarSearch label={contentType} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      {/* Data List */}
      <SidebarDataList data={filteredData} renderItem={renderItem} />
    </div>  
  )
}
