'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Heart, User, MapPin } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

type Profile = {
  id: string
  userId: string
  fullName: string | null
  birthDate: string | null
  city: string | null
  state: string | null
  profilePhoto: string | null
  user?: {
    name: string
  }
}

export function LikesTabs({ likedMe, iLiked }: { likedMe: Profile[], iLiked: Profile[] }) {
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

  return (
    <Tabs defaultValue="liked-me" className="w-full">
      <TabsList className="w-full grid grid-cols-2">
        <TabsTrigger value="liked-me" className="gap-2">
          <Heart className="h-4 w-4" />
          Curtiram você ({likedMe.length})
        </TabsTrigger>
        <TabsTrigger value="i-liked" className="gap-2">
          <Heart className="h-4 w-4" />
          Você curtiu ({iLiked.length})
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="liked-me" className="mt-4">
        {likedMe.length === 0 ? (
          <EmptyState message="Ninguém curtiu você ainda. Continue explorando!" />
        ) : (
          <ProfileGrid profiles={likedMe} calculateAge={calculateAge} />
        )}
      </TabsContent>
      
      <TabsContent value="i-liked" className="mt-4">
        {iLiked.length === 0 ? (
          <EmptyState message="Você ainda não curtiu ninguém. Comece a explorar!" />
        ) : (
          <ProfileGrid profiles={iLiked} calculateAge={calculateAge} />
        )}
      </TabsContent>
    </Tabs>
  )
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
        <Heart className="h-8 w-8 text-muted-foreground" />
      </div>
      <p className="text-muted-foreground">{message}</p>
    </div>
  )
}

function ProfileGrid({ profiles, calculateAge }: { profiles: Profile[], calculateAge: (date: string | null) => number | null }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {profiles.map((profile) => {
        const age = calculateAge(profile.birthDate)
        return (
          <Card key={profile.id} className="overflow-hidden">
            <div className="aspect-square bg-muted relative">
              {profile.profilePhoto ? (
                <img
                  src={profile.profilePhoto}
                  alt={profile.fullName || 'Perfil'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                  <User className="h-12 w-12 text-muted-foreground" />
                </div>
              )}
            </div>
            <CardContent className="p-3">
              <p className="font-semibold truncate">
                {profile.fullName || profile.user?.name || 'Usuário'}
                {age && <span className="font-normal text-muted-foreground">, {age}</span>}
              </p>
              {(profile.city || profile.state) && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <MapPin className="h-3 w-3" />
                  <span className="truncate">{[profile.city, profile.state].filter(Boolean).join(', ')}</span>
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
