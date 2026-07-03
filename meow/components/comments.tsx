"use client"

import { useEffect, useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useUser } from "@/lib/AuthContext"
import axiosInstance from "@/lib/axiosinstance"

interface Comment {
  _id: string
  videoid: string
  userid: string
  commentbody: string
  usercommented: string
  commentedon: string
}

export default function Comments({ videoId }: { videoId: string }) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
  const [editText, setEditText] = useState("")
  const { user } = useUser()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadComments()
  }, [videoId])

  const loadComments = async () => {
    try {
      const res = await axiosInstance.get(`/comment/${videoId}`)
      setComments(res.data || [])
    } catch (error) {
    } finally {
      setLoading(false)
    }
  }

  const userPayload = () => ({
    userId: user?._id,
    firebaseUid: user?.firebaseUid,
    email: user?.email,
  })

  const handleSubmitComment = async () => {
    if (!user?._id || !newComment.trim()) return
    setIsSubmitting(true)
    try {
      const res = await axiosInstance.post("/comment/postcomment", {
        ...userPayload(),
        videoid: videoId,
        userid: user._id,
        commentbody: newComment,
        usercommented: user.name || user.channelname || "Anonymous",
      })
      if (res.data?.comment) {
        const created = res.data.result
        const newCommentObj: Comment = {
          _id: created?._id || Date.now().toString(),
          videoid: videoId,
          userid: user._id,
          commentbody: newComment,
          usercommented: user.name || user.channelname || "Anonymous",
          commentedon: created?.commentedon || new Date().toISOString(),
        }
        setComments([newCommentObj, ...comments])
      }
      setNewComment("")
    } catch (error) {
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (comment: Comment) => {
    setEditingCommentId(comment._id)
    setEditText(comment.commentbody)
  }

  const handleUpdateComment = async () => {
    if (!editText.trim() || !user?._id || !editingCommentId) return
    try {
      const res = await axiosInstance.post(
        `/comment/editcomment/${editingCommentId}`,
        {
          ...userPayload(),
          commentbody: editText,
        }
      )
      if (res.data) {
        setComments((prev) =>
          prev.map((c) =>
            c._id === editingCommentId ? { ...c, commentbody: editText } : c
          )
        )
        setEditingCommentId(null)
        setEditText("")
      }
    } catch (error) {
    }
  }

  const handleDelete = async (id: string) => {
    if (!user?._id) return
    try {
      const params = new URLSearchParams()
      if (user._id) params.append("userId", String(user._id))
      if (user.firebaseUid) params.append("firebaseUid", String(user.firebaseUid))
      const res = await axiosInstance.delete(
        `/comment/deletecomment/${id}?${params.toString()}`,
        {
          headers: {
            "x-user-id": user._id || "",
            "x-firebase-uid": user.firebaseUid || "",
          },
        }
      )
      if (res.data?.comment) {
        setComments((prev) => prev.filter((c) => c._id !== id))
      }
    } catch (error) {
    }
  }

  if (loading) {
    return <div>Loading comments...</div>
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">{comments.length} Comments</h2>

      {user && (
        <div className="flex gap-4">
          <Avatar className="w-10 h-10">
            <AvatarImage src={user.image || user.photoURL || "https://github.com/shadcn.png"} />
            <AvatarFallback>{user.name?.[0] || "U"}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <Textarea
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[80px] resize-none border-0 border-b-2 rounded-none focus-visible:ring-0"
            />
            <div className="flex gap-2 justify-end">
              <Button
                variant="ghost"
                onClick={() => setNewComment("")}
                disabled={!newComment.trim()}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmitComment}
                disabled={!newComment.trim() || isSubmitting}
              >
                Comment
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-gray-500 italic">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="flex gap-4">
              <Avatar className="w-10 h-10">
                <AvatarFallback>{comment.usercommented?.[0] || "U"}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">
                    {comment.usercommented}
                  </span>
                </div>

                {editingCommentId === comment._id ? (
                  <div className="space-y-2">
                    <Textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />
                    <div className="flex gap-2 justify-end">
                      <Button
                        onClick={handleUpdateComment}
                        disabled={!editText.trim()}
                      >
                        Save
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setEditingCommentId(null)
                          setEditText("")
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-sm">{comment.commentbody}</p>
                    {String(comment.userid) === String(user?._id) && (
                      <div className="flex gap-2 mt-2 text-sm text-gray-500">
                        <button onClick={() => handleEdit(comment)}>
                          Edit
                        </button>
                        <button onClick={() => handleDelete(comment._id)}>
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
