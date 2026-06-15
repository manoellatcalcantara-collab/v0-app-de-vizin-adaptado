'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { createRoom } from '@/app/actions/vizin'
import { Button } from '@/components/ui/button'

export function AddRoomSimpleForm() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const photo = String(formData.get('photo') || '').trim()

    startTransition(async () => {
      await createRoom({
        title: String(formData.get('title')),
        price: Number(formData.get('price')),
        city: String(formData.get('city')),
        neighborhood: String(formData.get('neighborhood') || ''),
        description: String(formData.get('description') || ''),
        photos: photo ? [photo] : [],
        roomType: 'private',
        furnished: false,
        petFriendly: false,
      })

      toast.success('Quarto adicionado!')
      setOpen(false)
      router.refresh()
    })
  }

  if (!open) {
    return (
      <Button className="w-full" onClick={() => setOpen(true)}>
        <Plus className="h-4 w-4 mr-2" />
        Adicionar quarto
      </Button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border p-4">
      <input
        name="title"
        required
        placeholder="Título do quarto"
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
      />

      <input
        name="price"
        required
        type="number"
        placeholder="Preço mensal"
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
      />

      <input
        name="city"
        required
        placeholder="Cidade"
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
      />

      <input
        name="neighborhood"
        placeholder="Bairro"
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
      />

      <input
        name="photo"
        type="url"
        placeholder="Link da foto do quarto"
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
      />

      <textarea
        name="description"
        placeholder="Descrição"
        className="min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
      />

      <div className="flex gap-2">
        <Button type="submit" className="flex-1" disabled={pending}>
          {pending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          Salvar
        </Button>

        <Button type="button" variant="outline" onClick={() => setOpen(false)}>
          Cancelar
        </Button>
      </div>
    </form>
  )
}
