import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <section className="py-16 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Fique por dentro das novidades
          </h2>
          <p className="text-primary-100/80 mb-8">
            Receba ofertas exclusivas, dicas de cuidados e lançamentos diretamente no seu email.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/10 rounded-2xl p-6"
            >
              <p className="text-white text-lg font-medium">Obrigado por se inscrever! 🐾</p>
              <p className="text-primary-100/70 text-sm mt-1">Em breve você receberá nossas novidades.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor email"
                required
                className="flex-1 h-12 px-4 rounded-xl border-0 text-sm focus:outline-none focus:ring-2 focus:ring-warm-300"
              />
              <Button type="submit" variant="warm" size="lg" className="shrink-0">
                <Send className="w-4 h-4" />
                Inscrever
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
