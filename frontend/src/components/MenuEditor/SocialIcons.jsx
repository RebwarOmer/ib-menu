import React from 'react'
import {
  Flame,
  Leaf,
  Utensils,
  Wine,
  Pizza,
  Coffee,
  Star,
  Tag,
  Zap,
  Sparkles,
  ChefHat,
  Dumbbell
} from 'lucide-react'

export const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
)

export const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
)

export const SnapchatIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
    <path d="M12.067 2c-3.774 0-6.176 2.593-6.176 5.867 0 1.258.423 2.518.898 3.498.2.412.382.788.382 1.05 0 .343-.377.674-.954 1.157-1.12.937-2.191.737-2.73.541-.212-.078-.4-.145-.55-.145-.371 0-.71.306-.71.745 0 .548.572.939 1.34 1.229 1.265.478 2.656.326 3.654.195.344-.045.642-.084.845-.084.223 0 .424.053.645.176.685.38 1.488 1.42 2.052 2.152.434.564.887 1.152 1.304 1.152.417 0 .87-.588 1.304-1.152.564-.732 1.367-1.772 2.052-2.152.221-.123.422-.176.645-.176.203 0 .501.039.845.084.998.131 2.389.283 3.654-.195.768-.29 1.34-.681 1.34-1.229 0-.439-.339-.745-.71-.745-.15 0-.338.067-.55.145-.539.196-1.61.396-2.73-.541-.577-.483-.954-.814-.954-1.157 0-.262.182-.638.382-1.05.475-.98.898-2.24.898-3.498C18.243 4.593 15.841 2 12.067 2z"/>
  </svg>
)

export const TelegramIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.36-1 .54-1.43.53-.47-.01-1.37-.27-2.04-.49-.82-.27-1.47-.42-1.42-.88.03-.24.37-.49 1.02-.75 3.99-1.74 6.66-2.89 8.01-3.45 3.82-1.59 4.61-1.87 5.13-1.88.11 0 .37.03.54.17.14.12.18.28.2.4.01.06.02.2.01.32z"/>
  </svg>
)

export const XTwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

export const VECTOR_SYMBOLS = [
  { id: 'instagram', name: 'Instagram', icon: InstagramIcon, color: '#e1306c' },
  { id: 'facebook', name: 'Facebook', icon: FacebookIcon, color: '#1877f2' },
  { id: 'snapchat', name: 'Snapchat', icon: SnapchatIcon, color: '#fffc00' },
  { id: 'telegram', name: 'Telegram', icon: TelegramIcon, color: '#229ed9' },
  { id: 'x', name: 'X / Twitter', icon: XTwitterIcon, color: '#ffffff' },
  { id: 'flame', name: 'Spicy', icon: Flame, color: '#ef4444' },
  { id: 'leaf', name: 'Vegan', icon: Leaf, color: '#22c55e' },
  { id: 'utensils', name: 'Dining', icon: Utensils, color: '#f59e0b' },
  { id: 'wine', name: 'Drink', icon: Wine, color: '#a855f7' },
  { id: 'pizza', name: 'Pizza', icon: Pizza, color: '#eab308' },
  { id: 'coffee', name: 'Coffee', icon: Coffee, color: '#78350f' },
  { id: 'star', name: 'Star', icon: Star, color: '#eab308' },
  { id: 'tag', name: 'Discount', icon: Tag, color: '#3b82f6' },
  { id: 'zap', name: 'Fast', icon: Zap, color: '#eab308' },
  { id: 'sparkles', name: 'Special', icon: Sparkles, color: '#ec4899' },
  { id: 'chef', name: 'Chef', icon: ChefHat, color: '#f97316' },
  { id: 'dumbbell', name: 'Fitness', icon: Dumbbell, color: '#06b6d4' }
]
