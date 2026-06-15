'use client'

import Link from 'next/link'
import { User, MessageCircle } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'

type Match = {
  id: string
  userId1: string
  userId2: string
  createdAt: Date
  otherUser: {
    fullName: string | null
    profilePhoto: string | null
    user?: {
      name: string
    }
  }
  lastMessage: {
    content: string
    createdAt: Date
    senderId: string
  } | null
}

export function ChatList({ matches }: { matches: Match[] }) {
  if (matches.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <MessageCircle className="h-10 w-10 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Nenhum match ainda</h2>
        <p className="text-muted-foreground">
          Quando você e outra pessoa curtirem um ao outro, poderão conversar aqui!
        </p>
      </div>
    )
  }

  return (
    <div className="divide-y divide-border">
      {matches.map((match) => (
        <Link
          key={match.id}
          href={`/app/chat/${match.id}`}
          className="flex items-center gap-4 py-4 hover:bg-muted/50 transition-colors -mx-4 px-4"
        >
          <div className="w-14 h-14 rounded-full bg-muted flex-shrink-0 overflow-hidden">
            {match.otherUser.profilePhoto ? (
              <img
                src={match.otherUser.profilePhoto}
                alt={match.otherUser.fullName || 'Perfil'}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <User className="h-6 w-6 text-muted-foreground" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold truncate">
                {match.otherUser.fullName || match.otherUser.user?.name || 'Usuário'}
              </h3>
              {match.lastMessage && (
                <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                  {formatDistanceToNow(new Date(match.lastMessage.createdAt), {
                    addSuffix: true,
                    locale: ptBR,
                  })}
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground truncate">
              {match.lastMessage?.content || 'Começar conversa...'}
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}
