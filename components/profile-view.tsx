'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { signOut } from '@/lib/auth-client'
import { createOrUpdateProfile } from '@/app/actions/vizin'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import {
  User,
  Settings,
  LogOut,
  MapPin,
  Calendar,
  Moon,
  Users,
  Home,
  DollarSign,
  Loader2,
  Edit,
  Camera,
} from 'lucide-react'
import Link from 'next/link'

type Profile = {
  id: string
  userId: string
  fullName: string | null
  birthDate: string | null
  gender: string | null
  sexuality: string | null
  hobbies: string[] | null
  city: string | null
  state: string | null
  bio: string | null
  profilePhoto: string | null
}

type QuestionnaireSelf = {
  sleepSchedule: string | null
  cleanlinessLevel: number | null
  noiseLevel: string | null
  guestsFrequency: string | null
  smokingHabit: string | null
  drinkingHabit: string | null
  petsOwner: boolean | null
  workFromHome: boolean | null
  personalityType: string | null
  socialLevel: string | null
}

type QuestionnaireIdeal = {
  sleepSchedulePreference: string | null
  cleanlinessPreference: number | null
  noiseLevelPreference: string | null
  guestsPreference: string | null
  smokingPreference: string | null
  drinkingPreference: string | null
  petsPreference: string | null
  genderPreference: string | null
  ageRangeMin: number | null
  ageRangeMax: number | null
}

type QuestionnaireApartment = {
  budgetMin: number | null
  budgetMax: number | null
  preferredCity: string | null
  preferredNeighborhoods: string[] | null
  roomType: string | null
  amenities: string[] | null
  petFriendly: boolean | null
  furnished: string | null
  parkingNeeded: boolean | null
  moveInDate: string | null
}

type UserSession = {
  id: string
  name: string
  email: string
  image: string | null
}

export function ProfileView({
  user,
  profile,
  selfQuestions,
  idealQuestions,
  apartmentQuestions,
}: {
  user: UserSession | null
  profile: Profile | null
  selfQuestions: QuestionnaireSelf | null
  idealQuestions: QuestionnaireIdeal | null
  apartmentQuestions: QuestionnaireApartment | null
}) {
  const router = useRouter()
  const [loggingOut, setLoggingOut] = useState(false)
  const [photoUrl, setPhotoUrl] = useState(profile?.profilePhoto || '')
  const [savingPhoto, startSavingPhoto] = useTransition()

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await signOut()
      router.push('/')
      router.refresh()
    } catch {
      toast.error('Erro ao sair')
      setLoggingOut(false)
    }
  }

  const handleSavePhoto = () => {
    startSavingPhoto(async () => {
      await createOrUpdateProfile({
        profilePhoto: photoUrl.trim() || undefined,
      })

      toast.success('Foto atualizada!')
      router.refresh()
    })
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

  const getSleepLabel = (schedule: string | null) => {
    switch (schedule) {
      case 'early': return 'Dorme cedo (antes das 22h)'
      case 'normal': return 'Horário normal (22h-00h)'
      case 'late': return 'Dorme tarde (depois da 00h)'
      case 'variable': return 'Horário variável'
      default: return 'Não informado'
    }
  }

  const getPersonalityLabel = (type: string | null) => {
    switch (type) {
      case 'introvert': return 'Introvertido'
      case 'extrovert': return 'Extrovertido'
      case 'ambivert': return 'Ambivertido'
      default: return 'Não informado'
    }
  }

  const getNoiseLabel = (level: string | null) => {
    switch (level) {
      case 'quiet': return 'Silencioso'
      case 'moderate': return 'Moderado'
      case 'loud': return 'Gosta de música alta'
      case 'variable': return 'Depende do momento'
      default: return 'Não informado'
    }
  }

  const getGuestsLabel = (freq: string | null) => {
    switch (freq) {
      case 'never': return 'Raramente/nunca'
      case 'sometimes': return 'Às vezes'
      case 'often': return 'Frequentemente'
      case 'always': return 'Sempre'
      default: return 'Não informado'
    }
  }

  const getRoomTypeLabel = (type: string | null) => {
    switch (type) {
      case 'private': return 'Quarto individual'
      case 'shared': return 'Quarto compartilhado'
      case 'any': return 'Tanto faz'
      default: return 'Não informado'
    }
  }

  const getGenderLabel = (gender: string | null) => {
    switch (gender) {
      case 'male': return 'Masculino'
      case 'female': return 'Feminino'
      case 'nonbinary': return 'Não-binário'
      case 'any': return 'Sem preferência'
      default: return 'Não informado'
    }
  }

  const age = calculateAge(profile?.birthDate || null)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-md border-b border-border px-4 py-4">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <h1 className="text-xl font-bold">Perfil</h1>
          <Link href="/app/profile/settings">
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </header>

      <main className="pt-20 pb-4 px-4">
        <div className="max-w-lg mx-auto space-y-6">
          {/* Profile Header */}
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-4 overflow-hidden">
              {profile?.profilePhoto ? (
                <img
                  src={profile.profilePhoto}
                  alt={profile.fullName || 'Perfil'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="h-12 w-12 text-muted-foreground" />
                </div>
              )}
            </div>
            <div className="flex gap-2 mt-2 mb-4">
              <input
                type="url"
                placeholder="Link da foto"
                value={photoUrl}
                onChange={(event) => setPhotoUrl(event.target.value)}
                className="h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm"
              />

              <Button size="sm" onClick={handleSavePhoto} disabled={savingPhoto}>
                {savingPhoto ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Camera className="h-4 w-4" />
                )}
              </Button>
            </div>
            <h2 className="text-2xl font-bold">
              {profile?.fullName || user?.name || 'Usuário'}
              {age && <span className="font-normal text-muted-foreground">, {age}</span>}
            </h2>
            {(profile?.city || profile?.state) && (
              <div className="flex items-center justify-center gap-1 text-muted-foreground mt-1">
                <MapPin className="h-4 w-4" />
                <span>{[profile.city, profile.state].filter(Boolean).join(', ')}</span>
              </div>
            )}
            <p className="text-muted-foreground mt-1">{user?.email}</p>
            
            {profile?.bio && (
              <p className="mt-4 text-sm text-muted-foreground">{profile.bio}</p>
            )}
            
            {profile?.hobbies && profile.hobbies.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {profile.hobbies.map((hobby) => (
                  <span key={hobby} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                    {hobby}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Questionnaire Results */}
          <Tabs defaultValue="self" className="w-full">
            <TabsList className="w-full grid grid-cols-3">
              <TabsTrigger value="self" className="text-xs">
                <User className="h-3 w-3 mr-1" />
                Eu
              </TabsTrigger>
              <TabsTrigger value="ideal" className="text-xs">
                <Users className="h-3 w-3 mr-1" />
                Ideal
              </TabsTrigger>
              <TabsTrigger value="apartment" className="text-xs">
                <Home className="h-3 w-3 mr-1" />
                Apto
              </TabsTrigger>
            </TabsList>

            <TabsContent value="self" className="mt-4 space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Moon className="h-4 w-4" />
                    Seus hábitos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sono</span>
                    <span>{getSleepLabel(selfQuestions?.sleepSchedule)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Organização</span>
                    <span>{selfQuestions?.cleanlinessLevel || '-'}/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Barulho</span>
                    <span>{getNoiseLabel(selfQuestions?.noiseLevel)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Visitas</span>
                    <span>{getGuestsLabel(selfQuestions?.guestsFrequency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Personalidade</span>
                    <span>{getPersonalityLabel(selfQuestions?.personalityType)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fumante</span>
                    <span>{selfQuestions?.smokingHabit === 'yes' ? 'Sim' : 'Não'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pets</span>
                    <span>{selfQuestions?.petsOwner ? 'Sim' : 'Não'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Home office</span>
                    <span>{selfQuestions?.workFromHome ? 'Sim' : 'Não'}</span>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ideal" className="mt-4 space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Roommate ideal
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gênero</span>
                    <span>{getGenderLabel(idealQuestions?.genderPreference)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Faixa etária</span>
                    <span>
                      {idealQuestions?.ageRangeMin || 18} - {idealQuestions?.ageRangeMax || 50} anos
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sono</span>
                    <span>{getSleepLabel(idealQuestions?.sleepSchedulePreference)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Organização mín.</span>
                    <span>{idealQuestions?.cleanlinessPreference || '-'}/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fumante</span>
                    <span>
                      {idealQuestions?.smokingPreference === 'no'
                        ? 'Não fumante'
                        : idealQuestions?.smokingPreference === 'yes'
                        ? 'Pode fumar'
                        : 'Tanto faz'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pets</span>
                    <span>
                      {idealQuestions?.petsPreference === 'no'
                        ? 'Sem pets'
                        : idealQuestions?.petsPreference === 'yes'
                        ? 'Pode ter pets'
                        : 'Tanto faz'}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="apartment" className="mt-4 space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Home className="h-4 w-4" />
                    Preferências de apartamento
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cidade</span>
                    <span>{apartmentQuestions?.preferredCity || 'Não informado'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Orçamento</span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      R$ {apartmentQuestions?.budgetMin?.toLocaleString('pt-BR') || '0'} - R${' '}
                      {apartmentQuestions?.budgetMax?.toLocaleString('pt-BR') || '0'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tipo de quarto</span>
                    <span>{getRoomTypeLabel(apartmentQuestions?.roomType)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mobiliado</span>
                    <span>
                      {apartmentQuestions?.furnished === 'yes'
                        ? 'Sim'
                        : apartmentQuestions?.furnished === 'no'
                        ? 'Não'
                        : 'Tanto faz'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Aceita pets</span>
                    <span>{apartmentQuestions?.petFriendly ? 'Sim' : 'Não'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vaga de garagem</span>
                    <span>{apartmentQuestions?.parkingNeeded ? 'Sim' : 'Não'}</span>
                  </div>
                  {apartmentQuestions?.moveInDate && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Data de mudança</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(apartmentQuestions.moveInDate).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  )}
                  {apartmentQuestions?.amenities && apartmentQuestions.amenities.length > 0 && (
                    <div className="pt-2">
                      <span className="text-muted-foreground block mb-2">Comodidades desejadas</span>
                      <div className="flex flex-wrap gap-1.5">
                        {apartmentQuestions.amenities.map((amenity) => (
                          <span key={amenity} className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Actions */}
          <div className="space-y-3">
            <Link href="/onboarding" className="block">
              <Button variant="outline" className="w-full">
                <Edit className="h-4 w-4 mr-2" />
                Editar questionários
              </Button>
            </Link>
            <Button
              variant="destructive"
              className="w-full"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              {loggingOut ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <LogOut className="h-4 w-4 mr-2" />
              )}
              Sair da conta
            </Button>
          </div>
        </div>
      </main>
    </>
  )
}
