"use client"

import { FC, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"
import { IconTrash } from "@tabler/icons-react"

interface DeleteFolderProps {
  folder: { id: string; name: string }
  onDeleteFolder?: (folderId: string, deleteItems?: boolean) => void
}

export const DeleteFolder: FC<DeleteFolderProps> = ({ folder, onDeleteFolder }) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [showFolderDialog, setShowFolderDialog] = useState(false)

  const handleDeleteFolderOnly = () => {
    onDeleteFolder?.(folder.id, false)
    setShowFolderDialog(false)
  }

  const handleDeleteFolderAndItems = () => {
    onDeleteFolder?.(folder.id, true)
    setShowFolderDialog(false)
  }

  return (
    <Dialog open={showFolderDialog} onOpenChange={setShowFolderDialog}>
      <DialogTrigger asChild>
        <IconTrash className="hover:opacity-50" size={18} />
      </DialogTrigger>

      <DialogContent className="min-w-[550px]">
        <DialogHeader>
          <DialogTitle>Delete {folder.name}</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this folder?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button variant="ghost" onClick={() => setShowFolderDialog(false)}>
            Cancel
          </Button>

          <Button ref={buttonRef} variant="destructive" onClick={handleDeleteFolderAndItems}>
            Delete Folder & Included Items
          </Button>

          <Button ref={buttonRef} variant="destructive" onClick={handleDeleteFolderOnly}>
            Delete Folder Only
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
