'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { profile, questionnaireSelf, questionnaireIdeal, questionnaireApartment, swipeAction, match, message, room, user } from '@/lib/db/schema'
import { and, eq, or, ne, notInArray, desc, sql } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

export async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function getSession() {
  return auth.api.getSession({ headers: await headers() })
}

// Profile Actions
export async function getProfile() {
  const userId = await getUserId()
  const profiles = await db.select().from(profile).where(eq(profile.userId, userId))
  return profiles[0] || null
}

export async function getProfileByUserId(targetUserId: string) {
  const profiles = await db.select().from(profile).where(eq(profile.userId, targetUserId))
  return profiles[0] || null
}

export async function createOrUpdateProfile(data: {
  fullName?: string
  birthDate?: string
  gender?: string
  sexuality?: string
  hobbies?: string[]
  city?: string
  state?: string
  cep?: string
  cpf?: string
  profilePhoto?: string
  bio?: string
  onboardingCompleted?: boolean
}) {
  const userId = await getUserId()
  const existing = await getProfile()
  
  if (existing) {
    await db.update(profile)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(profile.userId, userId))
  } else {
    await db.insert(profile).values({
      id: crypto.randomUUID(),
      userId,
      ...data,
    })
  }
  revalidatePath('/')
}

// Questionnaire Self Actions
export async function getQuestionnaireSelf() {
  const userId = await getUserId()
  const results = await db.select().from(questionnaireSelf).where(eq(questionnaireSelf.userId, userId))
  return results[0] || null
}

export async function saveQuestionnaireSelf(data: {
  sleepSchedule?: string
  cleanlinessLevel?: number
  noiseLevel?: string
  guestsFrequency?: string
  smokingHabit?: string
  drinkingHabit?: string
  petsOwner?: boolean
  workFromHome?: boolean
  personalityType?: string
  socialLevel?: string
}) {
  const userId = await getUserId()
  const existing = await getQuestionnaireSelf()
  
  if (existing) {
    await db.update(questionnaireSelf)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(questionnaireSelf.userId, userId))
  } else {
    await db.insert(questionnaireSelf).values({
      id: crypto.randomUUID(),
      userId,
      ...data,
    })
  }
  revalidatePath('/')
}

// Questionnaire Ideal Actions
export async function getQuestionnaireIdeal() {
  const userId = await getUserId()
  const results = await db.select().from(questionnaireIdeal).where(eq(questionnaireIdeal.userId, userId))
  return results[0] || null
}

export async function saveQuestionnaireIdeal(data: {
  sleepSchedulePreference?: string
  cleanlinessPreference?: number
  noiseLevelPreference?: string
  guestsPreference?: string
  smokingPreference?: string
  drinkingPreference?: string
  petsPreference?: string
  workFromHomePreference?: string
  personalityPreference?: string
  socialPreference?: string
  genderPreference?: string
  ageRangeMin?: number
  ageRangeMax?: number
}) {
  const userId = await getUserId()
  const existing = await getQuestionnaireIdeal()
  
  if (existing) {
    await db.update(questionnaireIdeal)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(questionnaireIdeal.userId, userId))
  } else {
    await db.insert(questionnaireIdeal).values({
      id: crypto.randomUUID(),
      userId,
      ...data,
    })
  }
  revalidatePath('/')
}

// Questionnaire Apartment Actions
export async function getQuestionnaireApartment() {
  const userId = await getUserId()
  const results = await db.select().from(questionnaireApartment).where(eq(questionnaireApartment.userId, userId))
  return results[0] || null
}

export async function saveQuestionnaireApartment(data: {
  budgetMin?: number
  budgetMax?: number
  preferredCity?: string
  preferredNeighborhoods?: string[]
  roomType?: string
  amenities?: string[]
  petFriendly?: boolean
  furnished?: string
  parkingNeeded?: boolean
  moveInDate?: string
}) {
  const userId = await getUserId()
  const existing = await getQuestionnaireApartment()
  
  if (existing) {
    await db.update(questionnaireApartment)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(questionnaireApartment.userId, userId))
  } else {
    await db.insert(questionnaireApartment).values({
      id: crypto.randomUUID(),
      userId,
      ...data,
    })
  }
  revalidatePath('/')
}

// Swipe Actions
export async function performSwipe(targetUserId: string, action: 'like' | 'dislike') {
  const userId = await getUserId()
  
  // Check if already swiped
  const existing = await db.select().from(swipeAction)
    .where(and(
      eq(swipeAction.userId, userId),
      eq(swipeAction.targetUserId, targetUserId)
    ))
  
  if (existing.length > 0) {
    return { success: false, message: 'Já votou neste perfil' }
  }
  
  // Save swipe action
  await db.insert(swipeAction).values({
    id: crypto.randomUUID(),
    userId,
    targetUserId,
    action,
  })
  
  // Check for match if it was a like
  if (action === 'like') {
    const reciprocalLike = await db.select().from(swipeAction)
      .where(and(
        eq(swipeAction.userId, targetUserId),
        eq(swipeAction.targetUserId, userId),
        eq(swipeAction.action, 'like')
      ))
    
    if (reciprocalLike.length > 0) {
      // Create match
      await db.insert(match).values({
        id: crypto.randomUUID(),
        userId1: userId < targetUserId ? userId : targetUserId,
        userId2: userId < targetUserId ? targetUserId : userId,
      })
      
      revalidatePath('/app/likes')
      revalidatePath('/app/chat')
      return { success: true, match: true }
    }
  }
  
  revalidatePath('/app/swipe')
  return { success: true, match: false }
}

// Get profiles for swiping
export async function getSwipeProfiles() {
  const userId = await getUserId()
  
  // Get profiles the user has already swiped on
  const swipedProfiles = await db.select({ targetUserId: swipeAction.targetUserId })
    .from(swipeAction)
    .where(eq(swipeAction.userId, userId))
  
  const swipedIds = swipedProfiles.map(s => s.targetUserId)
  swipedIds.push(userId) // Exclude self
  
  // Get all profiles that haven't been swiped and have completed onboarding
  const profiles = await db.select()
    .from(profile)
    .where(and(
      notInArray(profile.userId, swipedIds),
      eq(profile.onboardingCompleted, true)
    ))
    .limit(20)
  
  // Get user info for each profile
  const profilesWithUser = await Promise.all(
    profiles.map(async (p) => {
      const userData = await db.select().from(user).where(eq(user.id, p.userId))
      const selfData = await db.select().from(questionnaireSelf).where(eq(questionnaireSelf.userId, p.userId))
      return {
        ...p,
        user: userData[0],
        questionnaireSelf: selfData[0] || null,
      }
    })
  )
  
  return profilesWithUser
}

// Get likes (who liked you and who you liked)
export async function getLikes() {
  const userId = await getUserId()
  
  // People who liked me
  const likedMe = await db.select()
    .from(swipeAction)
    .where(and(
      eq(swipeAction.targetUserId, userId),
      eq(swipeAction.action, 'like')
    ))
  
  // People I liked
  const iLiked = await db.select()
    .from(swipeAction)
    .where(and(
      eq(swipeAction.userId, userId),
      eq(swipeAction.action, 'like')
    ))
  
  // Get profiles
  const likedMeProfiles = await Promise.all(
    likedMe.map(async (l) => {
      const profileData = await db.select().from(profile).where(eq(profile.userId, l.userId))
      const userData = await db.select().from(user).where(eq(user.id, l.userId))
      return { ...profileData[0], user: userData[0] }
    })
  )
  
  const iLikedProfiles = await Promise.all(
    iLiked.map(async (l) => {
      const profileData = await db.select().from(profile).where(eq(profile.userId, l.targetUserId))
      const userData = await db.select().from(user).where(eq(user.id, l.targetUserId))
      return { ...profileData[0], user: userData[0] }
    })
  )
  
  return { likedMe: likedMeProfiles, iLiked: iLikedProfiles }
}

// Get matches
export async function getMatches() {
  const userId = await getUserId()
  
  const matches = await db.select()
    .from(match)
    .where(or(
      eq(match.userId1, userId),
      eq(match.userId2, userId)
    ))
    .orderBy(desc(match.createdAt))
  
  const matchesWithProfiles = await Promise.all(
    matches.map(async (m) => {
      const otherUserId = m.userId1 === userId ? m.userId2 : m.userId1
      const profileData = await db.select().from(profile).where(eq(profile.userId, otherUserId))
      const userData = await db.select().from(user).where(eq(user.id, otherUserId))
      const lastMessage = await db.select()
        .from(message)
        .where(eq(message.matchId, m.id))
        .orderBy(desc(message.createdAt))
        .limit(1)
      
      return {
        ...m,
        otherUser: { ...profileData[0], user: userData[0] },
        lastMessage: lastMessage[0] || null,
      }
    })
  )
  
  return matchesWithProfiles
}

// Chat Actions
export async function getMessages(matchId: string) {
  const userId = await getUserId()
  
  // Verify user is part of this match
  const matchData = await db.select().from(match).where(eq(match.id, matchId))
  if (!matchData[0] || (matchData[0].userId1 !== userId && matchData[0].userId2 !== userId)) {
    throw new Error('Unauthorized')
  }
  
  const messages = await db.select()
    .from(message)
    .where(eq(message.matchId, matchId))
    .orderBy(message.createdAt)
  
  return messages
}

export async function sendMessage(matchId: string, content: string) {
  const userId = await getUserId()
  
  // Verify user is part of this match
  const matchData = await db.select().from(match).where(eq(match.id, matchId))
  if (!matchData[0] || (matchData[0].userId1 !== userId && matchData[0].userId2 !== userId)) {
    throw new Error('Unauthorized')
  }
  
  await db.insert(message).values({
    id: crypto.randomUUID(),
    matchId,
    senderId: userId,
    content,
  })
  
  revalidatePath(`/app/chat/${matchId}`)
}

// Room Actions
export async function getRooms() {
  const rooms = await db.select()
    .from(room)
    .where(eq(room.active, true))
    .orderBy(desc(room.createdAt))
  
  const roomsWithOwners = await Promise.all(
    rooms.map(async (r) => {
      const profileData = await db.select().from(profile).where(eq(profile.userId, r.userId))
      const userData = await db.select().from(user).where(eq(user.id, r.userId))
      return { ...r, owner: { ...profileData[0], user: userData[0] } }
    })
  )
  
  return roomsWithOwners
}

export async function getMyRooms() {
  const userId = await getUserId()
  return db.select().from(room).where(eq(room.userId, userId))
}

export async function createRoom(data: {
  title: string
  description?: string
  price: number
  city: string
  neighborhood?: string
  address?: string
  photos?: string[]
  amenities?: string[]
  availableFrom?: string
  roomType?: string
  furnished?: boolean
  petFriendly?: boolean
}) {
  const userId = await getUserId()
  
  await db.insert(room).values({
    id: crypto.randomUUID(),
    userId,
    ...data,
  })
  
  revalidatePath('/app/rooms')
}

export async function checkOnboardingStatus() {
  try {
    const userId = await getUserId()
    const profileData = await db.select().from(profile).where(eq(profile.userId, userId))
    return profileData[0]?.onboardingCompleted ?? false
  } catch {
    return false
  }
}
