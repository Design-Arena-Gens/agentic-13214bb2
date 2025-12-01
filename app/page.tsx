'use client'

import { useState, useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import styles from './page.module.css'

const MapComponent = dynamic(() => import('./components/Map'), {
  ssr: false,
  loading: () => <div className={styles.mapLoading}>Loading map...</div>
})

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface CountryInfo {
  name: string
  capital: string
  population: string
  area: string
  region: string
  languages: string
  currency: string
}

const countryData: Record<string, CountryInfo> = {
  'united states': {
    name: 'United States',
    capital: 'Washington, D.C.',
    population: '331 million',
    area: '9.8 million km²',
    region: 'North America',
    languages: 'English',
    currency: 'US Dollar (USD)'
  },
  'usa': {
    name: 'United States',
    capital: 'Washington, D.C.',
    population: '331 million',
    area: '9.8 million km²',
    region: 'North America',
    languages: 'English',
    currency: 'US Dollar (USD)'
  },
  'china': {
    name: 'China',
    capital: 'Beijing',
    population: '1.4 billion',
    area: '9.6 million km²',
    region: 'Asia',
    languages: 'Mandarin Chinese',
    currency: 'Yuan (CNY)'
  },
  'japan': {
    name: 'Japan',
    capital: 'Tokyo',
    population: '125 million',
    area: '377,975 km²',
    region: 'Asia',
    languages: 'Japanese',
    currency: 'Yen (JPY)'
  },
  'france': {
    name: 'France',
    capital: 'Paris',
    population: '67 million',
    area: '643,801 km²',
    region: 'Europe',
    languages: 'French',
    currency: 'Euro (EUR)'
  },
  'germany': {
    name: 'Germany',
    capital: 'Berlin',
    population: '83 million',
    area: '357,022 km²',
    region: 'Europe',
    languages: 'German',
    currency: 'Euro (EUR)'
  },
  'brazil': {
    name: 'Brazil',
    capital: 'Brasília',
    population: '214 million',
    area: '8.5 million km²',
    region: 'South America',
    languages: 'Portuguese',
    currency: 'Real (BRL)'
  },
  'india': {
    name: 'India',
    capital: 'New Delhi',
    population: '1.4 billion',
    area: '3.3 million km²',
    region: 'Asia',
    languages: 'Hindi, English',
    currency: 'Rupee (INR)'
  },
  'australia': {
    name: 'Australia',
    capital: 'Canberra',
    population: '26 million',
    area: '7.7 million km²',
    region: 'Oceania',
    languages: 'English',
    currency: 'Australian Dollar (AUD)'
  },
  'canada': {
    name: 'Canada',
    capital: 'Ottawa',
    population: '38 million',
    area: '9.9 million km²',
    region: 'North America',
    languages: 'English, French',
    currency: 'Canadian Dollar (CAD)'
  },
  'russia': {
    name: 'Russia',
    capital: 'Moscow',
    population: '144 million',
    area: '17.1 million km²',
    region: 'Europe/Asia',
    languages: 'Russian',
    currency: 'Ruble (RUB)'
  },
  'united kingdom': {
    name: 'United Kingdom',
    capital: 'London',
    population: '67 million',
    area: '243,610 km²',
    region: 'Europe',
    languages: 'English',
    currency: 'Pound Sterling (GBP)'
  },
  'uk': {
    name: 'United Kingdom',
    capital: 'London',
    population: '67 million',
    area: '243,610 km²',
    region: 'Europe',
    languages: 'English',
    currency: 'Pound Sterling (GBP)'
  },
  'mexico': {
    name: 'Mexico',
    capital: 'Mexico City',
    population: '128 million',
    area: '1.9 million km²',
    region: 'North America',
    languages: 'Spanish',
    currency: 'Peso (MXN)'
  },
  'italy': {
    name: 'Italy',
    capital: 'Rome',
    population: '60 million',
    area: '301,340 km²',
    region: 'Europe',
    languages: 'Italian',
    currency: 'Euro (EUR)'
  },
  'spain': {
    name: 'Spain',
    capital: 'Madrid',
    population: '47 million',
    area: '505,990 km²',
    region: 'Europe',
    languages: 'Spanish',
    currency: 'Euro (EUR)'
  }
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I\'m your atlas assistant. Ask me about any country, region, or geographic feature. Try asking "Tell me about Japan" or "What\'s the capital of France?"' }
  ])
  const [input, setInput] = useState('')
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])

    const lowerInput = input.toLowerCase()
    let response = ''

    const foundCountry = Object.keys(countryData).find(country =>
      lowerInput.includes(country)
    )

    if (foundCountry) {
      const info = countryData[foundCountry]
      setSelectedCountry(info.name)

      response = `**${info.name}**\n\n` +
        `📍 **Capital:** ${info.capital}\n` +
        `👥 **Population:** ${info.population}\n` +
        `📏 **Area:** ${info.area}\n` +
        `🌍 **Region:** ${info.region}\n` +
        `🗣️ **Languages:** ${info.languages}\n` +
        `💱 **Currency:** ${info.currency}\n\n` +
        `I've highlighted ${info.name} on the map for you!`
    } else if (lowerInput.includes('capital')) {
      response = 'I can help you find capitals! Try asking "What\'s the capital of France?" or "Tell me about Germany".'
    } else if (lowerInput.includes('population')) {
      response = 'I can provide population information! Ask me about a specific country like "What\'s the population of India?"'
    } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
      response = 'Hello! I\'m here to help you explore the world. Ask me about any country!'
    } else {
      response = `I can provide information about countries like the United States, China, Japan, France, Germany, Brazil, India, Australia, Canada, Russia, UK, Mexico, Italy, and Spain. Try asking about one of these countries!`
    }

    const assistantMessage: Message = { role: 'assistant', content: response }
    setMessages(prev => [...prev, assistantMessage])
    setInput('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.mapSection}>
        <MapComponent selectedCountry={selectedCountry} />
      </div>

      <div className={styles.chatSection}>
        <div className={styles.chatHeader}>
          <h1>🗺️ ChatGPT Atlas</h1>
          <p>Explore the world through conversation</p>
        </div>

        <div className={styles.messages}>
          {messages.map((msg, idx) => (
            <div key={idx} className={`${styles.message} ${styles[msg.role]}`}>
              <div className={styles.messageContent}>
                {msg.content.split('\n').map((line, i) => (
                  <span key={i}>
                    {line.startsWith('**') && line.endsWith('**') ? (
                      <strong>{line.slice(2, -2)}</strong>
                    ) : (
                      line
                    )}
                    <br />
                  </span>
                ))}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className={styles.inputArea}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about any country..."
            className={styles.input}
          />
          <button onClick={handleSend} className={styles.sendButton}>
            Send
          </button>
        </div>
      </div>
    </div>
  )
}
