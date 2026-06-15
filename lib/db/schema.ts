import { pgTable, text, timestamp, boolean, integer, date } from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------
export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- Vizin App Tables -------------------------------------------

export const profile = pgTable('profile', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull().unique(),
  fullName: text('fullName'),
  birthDate: date('birthDate'),
  gender: text('gender'),
  sexuality: text('sexuality'),
  hobbies: text('hobbies').array(),
  city: text('city'),
  state: text('state'),
  cep: text('cep'),
  cpf: text('cpf'),
  profilePhoto: text('profilePhoto'),
  bio: text('bio'),
  onboardingCompleted: boolean('onboardingCompleted').default(false),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const questionnaireSelf = pgTable('questionnaire_self', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull().unique(),
  sleepSchedule: text('sleepSchedule'),
  cleanlinessLevel: integer('cleanlinessLevel'),
  noiseLevel: text('noiseLevel'),
  guestsFrequency: text('guestsFrequency'),
  smokingHabit: text('smokingHabit'),
  drinkingHabit: text('drinkingHabit'),
  petsOwner: boolean('petsOwner'),
  workFromHome: boolean('workFromHome'),
  personalityType: text('personalityType'),
  socialLevel: text('socialLevel'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const questionnaireIdeal = pgTable('questionnaire_ideal', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull().unique(),
  sleepSchedulePreference: text('sleepSchedulePreference'),
  cleanlinessPreference: integer('cleanlinessPreference'),
  noiseLevelPreference: text('noiseLevelPreference'),
  guestsPreference: text('guestsPreference'),
  smokingPreference: text('smokingPreference'),
  drinkingPreference: text('drinkingPreference'),
  petsPreference: text('petsPreference'),
  workFromHomePreference: text('workFromHomePreference'),
  personalityPreference: text('personalityPreference'),
  socialPreference: text('socialPreference'),
  genderPreference: text('genderPreference'),
  ageRangeMin: integer('ageRangeMin'),
  ageRangeMax: integer('ageRangeMax'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const questionnaireApartment = pgTable('questionnaire_apartment', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull().unique(),
  budgetMin: integer('budgetMin'),
  budgetMax: integer('budgetMax'),
  preferredCity: text('preferredCity'),
  preferredNeighborhoods: text('preferredNeighborhoods').array(),
  roomType: text('roomType'),
  amenities: text('amenities').array(),
  petFriendly: boolean('petFriendly'),
  furnished: text('furnished'),
  parkingNeeded: boolean('parkingNeeded'),
  moveInDate: date('moveInDate'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const swipeAction = pgTable('swipe_action', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  targetUserId: text('targetUserId').notNull(),
  action: text('action').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const match = pgTable('match', {
  id: text('id').primaryKey(),
  userId1: text('userId1').notNull(),
  userId2: text('userId2').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const message = pgTable('message', {
  id: text('id').primaryKey(),
  matchId: text('matchId').notNull(),
  senderId: text('senderId').notNull(),
  content: text('content').notNull(),
  readAt: timestamp('readAt'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const room = pgTable('room', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  price: integer('price').notNull(),
  city: text('city').notNull(),
  neighborhood: text('neighborhood'),
  address: text('address'),
  photos: text('photos').array(),
  amenities: text('amenities').array(),
  availableFrom: date('availableFrom'),
  roomType: text('roomType'),
  furnished: boolean('furnished').default(false),
  petFriendly: boolean('petFriendly').default(false),
  active: boolean('active').default(true),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})
