'use client'

import { useState } from 'react'
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion'
import { performSwipe } from '@/app/actions/vizin'
import { toast } from 'sonner'
import { X, Heart, MapPin, Briefcase, Moon, Sparkles, User } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Profile = {
  id: string
  userId: string
  fullName: string | null
  birthDate: string | null
  gender: string | null
  city: string | null
  state: string | null
  hobbies: string[] | null
  bio: string | null
  profilePhoto: string | null
  user?: {
    id: string
    name: string
    email: string
    image: string | null
  }
  questionnaireSelf?: {
    sleepSchedule: string | null
    personalityType: string | null
    workFromHome: boolean | null
  } | null
}

export function SwipeCards({ profiles: initialProfiles }: { profiles: Profile[] }) {
  const [profiles, setProfiles] = useState(initialProfiles)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const currentProfile = profiles[currentIndex]

  const handleSwipe = async (direction: 'left' | 'right') => {
    if (!currentProfile || isAnimating) return
    
    setIsAnimating(true)
    const action = direction === 'right' ? 'like' : 'dislike'
    
    try {
      const result = await performSwipe(currentProfile.userId, action)
      
      if (result.match) {
        toast.success('Match! Vocês combinaram!', {
          description: `Você e ${currentProfile.fullName || 'esse usuário'} deram like um no outro!`,
        })
      }
      
      setCurrentIndex((prev) => prev + 1)
    } catch {
      toast.error('Erro ao processar swipe')
    }
    
    setIsAnimating(false)
  }

  const calculateAge = (birthDate: string | null) => {
    if (!birthDate) return null
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  if (!currentProfile) {
    return (
      <div className="text-center text-white/80 py-20">
        <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
          <Sparkles className="h-10 w-10 text-white/60" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Nenhum perfil no momento</h2>
        <p className="text-white/60">Volte mais tarde para encontrar novos roommates!</p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      <AnimatePresence mode="wait">
        <SwipeCard
          key={currentProfile.userId}
          profile={currentProfile}
          onSwipe={handleSwipe}
          calculateAge={calculateAge}
          isAnimating={isAnimating}
        />
      </AnimatePresence>
      
      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-6 mt-6">
        <Button
          size="lg"
          variant="outline"
          className="w-16 h-16 rounded-full bg-white/10 border-white/20 hover:bg-red-500/20 hover:border-red-500/50 text-white"
          onClick={() => handleSwipe('left')}
          disabled={isAnimating}
        >
          <X className="h-8 w-8" />
        </Button>
        <Button
          size="lg"
          className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg"
          onClick={() => handleSwipe('right')}
          disabled={isAnimating}
        >
          <Heart className="h-10 w-10" />
        </Button>
      </div>
    </div>
  )
}

function SwipeCard({
  profile,
  onSwipe,
  calculateAge,
  isAnimating,
}: {
  profile: Profile
  onSwipe: (direction: 'left' | 'right') => void
  calculateAge: (date: string | null) => number | null
  isAnimating: boolean
}) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 200], [-25, 25])
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.5])
  
  const likeOpacity = useTransform(x, [0, 100], [0, 1])
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0])

  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    if (isAnimating) return
    
    if (info.offset.x > 100 || info.velocity.x > 500) {
      onSwipe('right')
    } else if (info.offset.x < -100 || info.velocity.x < -500) {
      onSwipe('left')
    }
  }

  const age = calculateAge(profile.birthDate)

  const getPersonalityLabel = (type: string | null) => {
    switch (type) {
      case 'introvert': return 'Introvertido'
      case 'extrovert': return 'Extrovertido'
      case 'ambivert': return 'Ambivertido'
      default: return null
    }
  }

  const getSleepLabel = (schedule: string | null) => {
    switch (schedule) {
      case 'early': return 'Dorme cedo'
      case 'normal': return 'Horário normal'
      case 'late': return 'Dorme tarde'
      case 'variable': return 'Horário variável'
      default: return null
    }
  }

  return (
    <motion.div
      className="relative w-full aspect-[3/4] cursor-grab active:cursor-grabbing"
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.95, opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Card */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2d1b4e] to-[#1a0a2e] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
        {/* Profile Image or Avatar */}
        <div className="relative h-2/3 bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center">
          {profile.profilePhoto ? (
            <img
              src={profile.profilePhoto}
              alt={profile.fullName || 'Perfil'}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-white/10 flex items-center justify-center">
              <User className="h-16 w-16 text-white/40" />
            </div>
          )}
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0a2e] via-transparent to-transparent" />
        </div>
        
        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {profile.fullName || profile.user?.name || 'Usuário'}
              {age && <span className="font-normal text-white/70">, {age}</span>}
            </h2>
            {(profile.city || profile.state) && (
              <div className="flex items-center gap-1 text-white/60 mt-1">
                <MapPin className="h-4 w-4" />
                <span>{[profile.city, profile.state].filter(Boolean).join(', ')}</span>
              </div>
            )}
          </div>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {profile.questionnaireSelf?.personalityType && (
              <span className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-sm">
                {getPersonalityLabel(profile.questionnaireSelf.personalityType)}
              </span>
            )}
            {profile.questionnaireSelf?.sleepSchedule && (
              <span className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-sm flex items-center gap-1">
                <Moon className="h-3 w-3" />
                {getSleepLabel(profile.questionnaireSelf.sleepSchedule)}
              </span>
            )}
            {profile.questionnaireSelf?.workFromHome && (
              <span className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-sm flex items-center gap-1">
                <Briefcase className="h-3 w-3" />
                Home office
              </span>
            )}
          </div>
          
          {/* Bio */}
          {profile.bio && (
            <p className="text-white/70 text-sm line-clamp-2">{profile.bio}</p>
          )}
          
          {/* Hobbies */}
          {profile.hobbies && profile.hobbies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {profile.hobbies.slice(0, 4).map((hobby) => (
                <span key={hobby} className="px-2 py-0.5 rounded-full bg-purple-500/30 text-purple-200 text-xs">
                  {hobby}
                </span>
              ))}
              {profile.hobbies.length > 4 && (
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/60 text-xs">
                  +{profile.hobbies.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Like/Nope indicators */}
      <motion.div
        className="absolute top-8 left-6 px-4 py-2 rounded-lg border-4 border-green-500 text-green-500 font-bold text-2xl rotate-[-20deg]"
        style={{ opacity: likeOpacity }}
      >
        LIKE
      </motion.div>
      <motion.div
        className="absolute top-8 right-6 px-4 py-2 rounded-lg border-4 border-red-500 text-red-500 font-bold text-2xl rotate-[20deg]"
        style={{ opacity: nopeOpacity }}
      >
        NOPE
      </motion.div>
    </motion.div>
  )
}
