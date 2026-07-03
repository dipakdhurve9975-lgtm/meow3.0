import mongoose from "mongoose"
import users from "@/Modals/Auth.js"

export async function resolveUser(identity) {
  if (!identity) {
    return null
  }

  const value = String(identity)

  if (mongoose.Types.ObjectId.isValid(value)) {
    const user = await users.findById(value)

    if (user) {
      return user
    }
  }

  return users.findOne({
    $or: [{ firebaseUid: value }, { email: value }],
  })
}

export async function resolveUserFromBody(body) {
  return resolveUser(
    body.userId || body.userid || body.viewer || body.firebaseUid || body.uid || body.email
  )
}

export async function resolveUserFromRequest(request) {
  const url = new URL(request.url)
  return resolveUser(
    request.headers.get("x-user-id") ||
      request.headers.get("x-firebase-uid") ||
      url.searchParams.get("userId") ||
      url.searchParams.get("userid") ||
      url.searchParams.get("firebaseUid") ||
      url.searchParams.get("uid") ||
      url.searchParams.get("email")
  )
}
