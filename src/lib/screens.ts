import ask from '@/assets/screens/ask.webp'
import billsDark from '@/assets/screens/bills-dark.webp'
import billsLight from '@/assets/screens/bills-light.webp'
import card from '@/assets/screens/card.webp'
import cardsFound from '@/assets/screens/cards-found.webp'
import checkCards from '@/assets/screens/check-cards.webp'
import goals from '@/assets/screens/goals.webp'
import offersDark from '@/assets/screens/offers-dark.webp'
import offersLight from '@/assets/screens/offers-light.webp'
import statementsDark from '@/assets/screens/statements-dark.webp'
import statementsLight from '@/assets/screens/statements-light.webp'
import tip from '@/assets/screens/tip.webp'
import walletDark from '@/assets/screens/wallet-dark.webp'
import walletLight from '@/assets/screens/wallet-light.webp'

/** One phone screen from the app. `dark` is shown in the dark theme when there is one. */
export type Screen = { light: string; dark?: string; alt: string }

export const screens = {
  wallet: {
    light: walletLight,
    dark: walletDark,
    alt: 'The Wallet screen: three cards stacked, a box asking “Where are you paying?”, and the rewards earned this month.',
  },
  cardsFound: {
    light: cardsFound,
    alt: 'The screen after reading: 26 of 26 messages read, 13 purchases mapped to 4 cards, and the four cards found.',
  },
  checkCards: {
    light: checkCards,
    alt: 'The Check your cards screen, card 1 of 4: the card’s face, its name, credit limit and statement day read from a statement, and what it earns.',
  },
  ask: {
    light: ask,
    alt: 'The Wallet screen with the “Where are you paying?” box open and the last answer below it: a purchase at a food delivery shop and the card that earned the most.',
  },
  card: {
    light: card,
    alt: 'A card’s page: how much of the limit is used, points and what they are worth, points about to expire, the next goal and what the card earns.',
  },
  goals: {
    light: goals,
    alt: 'The Goals screen: progress towards a spend voucher and towards a waived annual fee, with a monthly limit below.',
  },
  bills: {
    light: billsLight,
    dark: billsDark,
    alt: 'The Bills screen: the amount due on one card with a “Mark as paid” button, other bills due, and the reminder setting.',
  },
  offers: {
    light: offersLight,
    dark: offersDark,
    alt: 'The Offers screen: saved offers listed under each card, with the shop, the discount and when it ends.',
  },
  statements: {
    light: statementsLight,
    dark: statementsDark,
    alt: 'The Statements by email screen: when it last checked, and what each bank’s statement added or why it was skipped.',
  },
  tip: {
    light: tip,
    alt: 'A shop tip. It names the card to use at the shop, the offers on two cards, and how to get the offer.',
  },
} satisfies Record<string, Screen>
