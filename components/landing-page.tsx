'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Users, Heart, MessageCircle, Sparkles, ArrowRight } from 'lucide-react'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image 
              src="/logo.png" 
              alt="Vizin Logo" 
              width={44} 
              height={44}
              className="rounded-xl"
            />
            <span className="text-2xl font-bold text-foreground">Vizin</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/sign-in">
              <Button variant="ghost" className="text-foreground hover:text-primary">Entrar</Button>
            </Link>
            <Link href="/sign-up">
              <Button className="bg-primary hover:bg-primary/90">Criar conta</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="pt-24">
        <section className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-8">
            <Sparkles className="h-4 w-4" />
            A nova forma de encontrar roommates
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
            Encontre seu{' '}
            <span className="text-primary">roommate ideal</span>{' '}
            no Brasil
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            O Vizin conecta pessoas com base em personalidade, estilo de vida e preferencias de moradia. 
            Responda nossos questionarios e encontre alguem que realmente combine com voce.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/sign-up">
              <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90">
                Comecar agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#como-funciona">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary/10">
                Como funciona
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section id="como-funciona" className="bg-muted/30 py-20">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Como funciona
            </h2>
            <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
              Em poucos passos voce encontra a pessoa certa para dividir apartamento
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background rounded-2xl p-8 shadow-sm border border-border hover:border-primary/50 transition-colors">
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6">
                  <Users className="h-7 w-7 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">1. Crie seu perfil</h3>
                <p className="text-muted-foreground">
                  Cadastre-se e responda nossos questionarios de personalidade e preferencias de moradia.
                </p>
              </div>
              
              <div className="bg-background rounded-2xl p-8 shadow-sm border border-border hover:border-primary/50 transition-colors">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Heart className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">2. Encontre matches</h3>
                <p className="text-muted-foreground">
                  Nosso algoritmo sugere pessoas compativeis. Deslize para a direita em quem te interessa!
                </p>
              </div>
              
              <div className="bg-background rounded-2xl p-8 shadow-sm border border-border hover:border-primary/50 transition-colors">
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6">
                  <MessageCircle className="h-7 w-7 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">3. Conecte-se</h3>
                <p className="text-muted-foreground">
                  Quando ha um match mutuo, conversem pelo chat e combinem os detalhes da moradia.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">10k+</div>
                <div className="text-muted-foreground">Usuarios ativos</div>
              </div>
              <div className="p-6 rounded-2xl bg-secondary/30 border border-secondary/50">
                <div className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-2">5k+</div>
                <div className="text-muted-foreground">Matches feitos</div>
              </div>
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Cidades</div>
              </div>
              <div className="p-6 rounded-2xl bg-secondary/30 border border-secondary/50">
                <div className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-2">98%</div>
                <div className="text-muted-foreground">Satisfacao</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-20">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Pronto para encontrar seu roommate?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Cadastre-se gratuitamente e comece a fazer matches hoje mesmo.
            </p>
            <Link href="/sign-up">
              <Button size="lg" className="text-lg px-8 py-6 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Criar minha conta
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image 
                src="/logo.png" 
                alt="Vizin Logo" 
                width={36} 
                height={36}
                className="rounded-lg brightness-0 invert"
              />
              <span className="text-xl font-bold text-background">Vizin</span>
            </div>
            <p className="text-background/60 text-sm">
              &copy; 2026 Vizin. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
