'use client'

import { MapPin, DollarSign, Bed, User, Calendar } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type Room = {
  id: string
  userId: string
  title: string
  description: string | null
  price: number
  city: string
  neighborhood: string | null
  photos: string[] | null
  amenities: string[] | null
  availableFrom: string | null
  roomType: string | null
  furnished: boolean | null
  petFriendly: boolean | null
  owner?: {
    fullName: string | null
    profilePhoto: string | null
    user?: {
      name: string
    }
  }
}

export function RoomsList({ rooms }: { rooms: Room[] }) {
  if (rooms.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <Bed className="h-10 w-10 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Nenhum quarto disponível</h2>
        <p className="text-muted-foreground">Novos quartos serão adicionados em breve!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {rooms.map((room) => (
        <Card key={room.id} className="overflow-hidden">
          <div className="aspect-video bg-muted relative">
            {room.photos && room.photos.length > 0 ? (
              <img
                src={room.photos[0]}
                alt={room.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                <Bed className="h-12 w-12 text-muted-foreground" />
              </div>
            )}
            <div className="absolute top-3 right-3 flex gap-2">
              {room.furnished && (
                <Badge variant="secondary">Mobiliado</Badge>
              )}
              {room.petFriendly && (
                <Badge variant="secondary">Pet friendly</Badge>
              )}
            </div>
          </div>
          
          <CardContent className="p-4 space-y-3">
            <div>
              <h3 className="font-semibold text-lg">{room.title}</h3>
              <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                <MapPin className="h-4 w-4" />
                <span>{[room.neighborhood, room.city].filter(Boolean).join(', ')}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-lg font-bold text-primary">
                <DollarSign className="h-5 w-5" />
                <span>R$ {room.price.toLocaleString('pt-BR')}/mês</span>
              </div>
              
              {room.roomType && (
                <Badge variant="outline">
                  {room.roomType === 'private' ? 'Individual' : 'Compartilhado'}
                </Badge>
              )}
            </div>
            
            {room.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">{room.description}</p>
            )}
            
            {room.amenities && room.amenities.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {room.amenities.slice(0, 4).map((amenity) => (
                  <span key={amenity} className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs">
                    {amenity}
                  </span>
                ))}
                {room.amenities.length > 4 && (
                  <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs">
                    +{room.amenities.length - 4}
                  </span>
                )}
              </div>
            )}
            
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  {room.owner?.profilePhoto ? (
                    <img src={room.owner.profilePhoto} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <User className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                <span className="text-sm text-muted-foreground">
                  {room.owner?.fullName || room.owner?.user?.name || 'Anônimo'}
                </span>
              </div>
              
              {room.availableFrom && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>Disponível a partir de {new Date(room.availableFrom).toLocaleDateString('pt-BR')}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
