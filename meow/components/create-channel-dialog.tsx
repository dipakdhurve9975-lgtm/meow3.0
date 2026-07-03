"use client"

import { FormEvent, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export default function CreateChannelDialog({
  open,
  onOpenChange,
  onChannelCreated,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onChannelCreated?: () => void
}) {
  const [channelName, setChannelName] = useState("")
  const [channelDescription, setChannelDescription] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (onChannelCreated) {
      onChannelCreated()
    }
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md md:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create your channel</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="channel-name">Channel Name</Label>
            <Input
              id="channel-name"
              name="name"
              value={channelName}
              onChange={(event) => setChannelName(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="channel-description">Channel Description</Label>
            <Textarea
              id="channel-description"
              name="description"
              value={channelDescription}
              onChange={(event) => setChannelDescription(event.target.value)}
              rows={4}
              placeholder="Tell viewers about your channel..."
            />
          </div>
          <DialogFooter className="flex justify-between sm:justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create channel</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
