<template>
  <div
    style="
      min-height: 100vh;
      width: 100%;
      background: linear-gradient(135deg, #faf8f3 0%, #f7f4ed 48%, #eef7ef 100%);
      font-family: Arial, sans-serif;
      color: #111111;
      padding: 34px 22px 50px 22px;
      box-sizing: border-box;
    "
  >
    <div style="width: 100%; max-width: 1200px; margin: 0 auto;">
      <!-- Header -->
      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          gap: 20px;
        "
      >
        <div style="display: flex; align-items: center; gap: 12px;">
          <div
            style="
              width: 44px;
              height: 44px;
              border-radius: 15px;
              background: #0f9d6e;
              color: white;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 25px;
              font-weight: 800;
              box-shadow: 0 10px 22px rgba(15, 157, 110, 0.24);
            "
          >
            ↔
          </div>

          <h1
            style="
              margin: 0;
              font-family: Georgia, 'Times New Roman', serif;
              font-size: 28px;
              font-weight: 800;
            "
          >
            RateMate
          </h1>
        </div>

        <div style="display: flex; align-items: center; gap: 14px;">
          <div style="text-align: right; font-size: 13px; color: #666;">
            <div>Signed in as</div>
            <strong style="color: #111; font-size: 15px;">{{ signedInUser }}</strong>
          </div>

          <button
            @click="logout"
            style="
              height: 40px;
              padding: 0 18px;
              border-radius: 14px;
              border: 1px solid #ddd8cf;
              background: rgba(255, 255, 255, 0.7);
              color: #555;
              font-weight: 700;
              cursor: pointer;
            "
          >
            ↪ Logout
          </button>
        </div>
      </div>

      <!-- Summary Cards -->
      <div
        style="
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 16px;
          margin-bottom: 26px;
        "
      >
        <div
          v-for="card in summaryCards"
          :key="card.title"
          :style="`
            background: ${card.bg};
            border: 1px solid ${card.border};
            border-radius: 16px;
            padding: 22px;
            box-shadow: 0 14px 35px rgba(32, 32, 32, 0.07);
            min-height: 105px;
            box-sizing: border-box;
          `"
        >
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <p
              style="
                margin: 0;
                font-size: 13px;
                color: #666;
                text-transform: uppercase;
              "
            >
              {{ card.title }}
            </p>

            <span :style="`color: ${card.iconColor}; font-size: 20px;`">
              {{ card.icon }}
            </span>
          </div>

          <h2 style="margin: 16px 0 5px 0; font-size: 24px;">
            {{ card.value }}
          </h2>

          <p style="margin: 0; font-size: 12px; color: #777;">
            {{ card.caption }}
          </p>
        </div>
      </div>

      <!-- Main Cards -->
      <div
        style="
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
          gap: 22px;
          align-items: start;
          margin-bottom: 28px;
        "
      >
        <!-- Currency Converter LEFT -->
        <div
          style="
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid #e7e2d8;
            border-radius: 22px;
            padding: 24px;
            box-shadow: 0 16px 38px rgba(32, 32, 32, 0.08);
            box-sizing: border-box;
            height: 455px;
          "
        >
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h2
                style="
                  margin: 0;
                  font-family: Georgia, 'Times New Roman', serif;
                  font-size: 22px;
                "
              >
                Currency Converter
              </h2>
            </div>

            <div
              style="
                width: 34px;
                height: 34px;
                background: #e4f3ec;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #0f9d6e;
                font-weight: 800;
              "
            >
              ⇆
            </div>
          </div>

          <label
            style="
              display: block;
              margin-top: 26px;
              margin-bottom: 8px;
              font-size: 13px;
              font-weight: 700;
              color: #555;
              text-transform: uppercase;
            "
          >
            Amount
          </label>

          <input
            v-model.number="amount"
            type="number"
            min="1"
            style="
              width: 100%;
              height: 56px;
              border-radius: 15px;
              border: 1px solid #d9d4ca;
              background: #f4f1eb;
              padding: 0 16px;
              font-size: 18px;
              font-weight: 700;
              outline: none;
              box-sizing: border-box;
            "
          />

          <div
            style="
              display: grid;
              grid-template-columns: 1fr 50px 1fr;
              gap: 12px;
              margin-top: 18px;
              align-items: end;
            "
          >
            <div>
              <label
                style="
                  display: block;
                  margin-bottom: 8px;
                  font-size: 13px;
                  font-weight: 700;
                  color: #555;
                  text-transform: uppercase;
                "
              >
                From
              </label>

              <select
                v-model="fromCurrency"
                style="
                  width: 100%;
                  height: 48px;
                  border-radius: 14px;
                  border: 1px solid #d9d4ca;
                  background: #f4f1eb;
                  padding: 0 14px;
                  font-weight: 700;
                  outline: none;
                "
              >
                <option
                  v-for="currency in currencies"
                  :key="currency.code"
                  :value="currency.code"
                >
                  {{ currency.code }} - {{ currency.name }}
                </option>
              </select>
            </div>

            <button
              @click="swapCurrencies"
              style="
                height: 48px;
                width: 48px;
                border-radius: 16px;
                border: 1px solid #ddd8cf;
                background: #f4f1eb;
                cursor: pointer;
                font-size: 18px;
              "
            >
              ⇄
            </button>

            <div>
              <label
                style="
                  display: block;
                  margin-bottom: 8px;
                  font-size: 13px;
                  font-weight: 700;
                  color: #555;
                  text-transform: uppercase;
                "
              >
                To
              </label>

              <select
                v-model="toCurrency"
                style="
                  width: 100%;
                  height: 48px;
                  border-radius: 14px;
                  border: 1px solid #d9d4ca;
                  background: #f4f1eb;
                  padding: 0 14px;
                  font-weight: 700;
                  outline: none;
                "
              >
                <option
                  v-for="currency in currencies"
                  :key="currency.code"
                  :value="currency.code"
                >
                  {{ currency.code }} - {{ currency.name }}
                </option>
              </select>
            </div>
          </div>

          <button
            @click="convertCurrency"
            style="
              width: 100%;
              height: 56px;
              border: none;
              border-radius: 15px;
              background: #0f9d6e;
              color: white;
              font-size: 16px;
              font-weight: 800;
              cursor: pointer;
              margin-top: 20px;
              box-shadow: 0 15px 28px rgba(15, 157, 110, 0.22);
            "
          >
            Convert
          </button>

          <div
            v-if="convertedAmount"
            style="
              margin-top: 16px;
              padding: 16px;
              border-radius: 15px;
              background: #f4f1eb;
              text-align: center;
              font-weight: 800;
              color: #0f9d6e;
            "
          >
            {{ amount }} {{ fromCurrency }} = {{ formatNumber(convertedAmount) }} {{ toCurrency }}
          </div>

          <button
            @click="addToFavorites"
            :disabled="isAlreadyFavorite"
            :style="{
              width: '100%',
              height: '40px',
              marginTop: '16px',
              borderRadius: '14px',
              border: '1px solid #e7e2d8',
              background: isAlreadyFavorite ? '#ffffff' : '#e4f3ec',
              color: isAlreadyFavorite ? '#aaa' : '#0f9d6e',
              fontWeight: '700',
              cursor: isAlreadyFavorite ? 'not-allowed' : 'pointer'
            }"
          >
            ☆ {{ isAlreadyFavorite ? 'Already in Favorites' : 'Add to Favorites' }}
          </button>
        </div>

        <!-- Live Currency Board RIGHT -->
        <div
          style="
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid #e7e2d8;
            border-radius: 22px;
            padding: 0;
            box-shadow: 0 16px 38px rgba(32, 32, 32, 0.08);
            box-sizing: border-box;
            height: 455px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
          "
        >
          <!-- Anchored Top Controls -->
          <div
            style="
              background: rgba(255, 255, 255, 0.98);
              border-bottom: 1px solid #e7e2d8;
              padding: 24px 24px 16px 24px;
              box-sizing: border-box;
              flex-shrink: 0;
            "
          >
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                gap: 14px;
                margin-bottom: 14px;
                flex-wrap: wrap;
              "
            >
              <div>
                <h2
                  style="
                    margin: 0;
                    font-family: Georgia, 'Times New Roman', serif;
                    font-size: 22px;
                    color: #111111;
                  "
                >
                  Live Currency Board
                </h2>

                <p style="margin: 6px 0 0 0; font-size: 13px; color: #777;">
                  Choose a base currency and compare live values
                </p>
              </div>

              <select
                v-model="liveBaseCurrency"
                @change="loadLiveBoard"
                style="
                  height: 40px;
                  border-radius: 14px;
                  border: 1px solid #d9d4ca;
                  background: #f4f1eb;
                  color: #111111;
                  padding: 0 12px;
                  font-weight: 700;
                  outline: none;
                  max-width: 190px;
                "
              >
                <option
                  v-for="currency in currencies"
                  :key="currency.code"
                  :value="currency.code"
                >
                  {{ currency.code }}
                </option>
              </select>
            </div>

            <input
              v-model="liveSearch"
              type="text"
              placeholder="Search currency code or name..."
              style="
                width: 100%;
                height: 44px;
                border-radius: 14px;
                border: 1px solid #d9d4ca;
                background: #f4f1eb;
                padding: 0 14px;
                font-size: 14px;
                font-weight: 600;
                outline: none;
                box-sizing: border-box;
              "
            />
          </div>

          <!-- Scrollable List -->
          <div
            style="
              flex: 1;
              overflow-y: auto;
              padding: 0 24px 20px 24px;
              box-sizing: border-box;
            "
          >
            <div
              style="
                display: grid;
                grid-template-columns: 1.4fr 1fr 1fr;
                gap: 12px;
                padding: 14px 0;
                border-bottom: 1px solid #e7e2d8;
                font-size: 12px;
                font-weight: 800;
                color: #777;
                text-transform: uppercase;
                background: rgba(255, 255, 255, 0.96);
                position: sticky;
                top: 0;
                z-index: 5;
              "
            >
              <div>Currency</div>
              <div>Pair</div>
              <div style="text-align: right;">Value</div>
            </div>

            <div
              v-for="item in filteredLiveBoardRates"
              :key="item.code"
              style="
                display: grid;
                grid-template-columns: 1.4fr 1fr 1fr;
                gap: 12px;
                padding: 14px 0;
                border-bottom: 1px solid #f1eee8;
                align-items: center;
              "
            >
              <div style="display: flex; align-items: center; gap: 12px;">
                <div style="font-size: 23px; line-height: 1;">
                  {{ item.flag }}
                </div>

                <div>
                  <div style="font-weight: 900; font-size: 15px; color: #111111;">
                    {{ item.code }}
                  </div>
                  <div style="font-size: 12px; color: #777;">
                    {{ item.name }}
                  </div>
                </div>
              </div>

              <div style="font-size: 13px; color: #555; font-weight: 700;">
                {{ liveBaseCurrency }} → {{ item.code }}
              </div>

              <div
                style="
                  text-align: right;
                  font-weight: 900;
                  color: #0f9d6e;
                  font-size: 16px;
                "
              >
                {{ formatNumber(item.rate) }}
              </div>
            </div>

            <div
              v-if="filteredLiveBoardRates.length === 0"
              style="
                padding: 28px 0;
                text-align: center;
                color: #777;
                font-size: 14px;
              "
            >
              No currency found.
            </div>

            <p style="margin: 14px 0 0 0; font-size: 12px; color: #777;">
              1 {{ liveBaseCurrency }} compared to other currencies · Last Updated:
              {{ lastUpdated }}
            </p>
          </div>
        </div>
      </div>

      <!-- Favorites -->
      <div
        style="
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        "
      >
        <h2
          style="
            margin: 0;
            font-family: Georgia, 'Times New Roman', serif;
            font-size: 22px;
          "
        >
          Favorite Pairs
        </h2>

        <span
          style="
            border: 1px solid #ddd8cf;
            border-radius: 12px;
            padding: 6px 12px;
            color: #777;
            font-size: 12px;
            background: rgba(255, 255, 255, 0.6);
          "
        >
          {{ favoritePairs.length }} saved
        </span>
      </div>

      <div
        v-if="favoritePairs.length === 0"
        style="
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid #e7e2d8;
          border-radius: 18px;
          padding: 22px;
          color: #777;
          font-size: 14px;
          margin-bottom: 28px;
          text-align: center;
        "
      >
        No favorite pairs yet. Convert a currency pair and click “Add to Favorites.”
      </div>

      <div
        v-else
        style="
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 14px;
          margin-bottom: 28px;
        "
      >
        <div
          v-for="pair in favoritePairs"
          :key="pair.from + pair.to"
          style="
            position: relative;
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid #e7e2d8;
            border-radius: 15px;
            padding: 16px;
            box-shadow: 0 12px 28px rgba(32, 32, 32, 0.07);
          "
        >
          <button
            @click="removeFavorite(pair)"
            title="Remove from favorites"
            style="
              position: absolute;
              top: 12px;
              right: 12px;
              border: none;
              background: transparent;
              color: #d9a437;
              font-size: 20px;
              font-weight: 900;
              cursor: pointer;
              line-height: 1;
            "
          >
            ★
          </button>

          <div style="font-weight: 800; font-size: 14px; padding-right: 30px;">
            {{ pair.from }} → {{ pair.to }}
          </div>

          <p style="margin: 8px 0 14px 0; color: #d9a437; font-weight: 800;">
            {{ formatNumber(pair.rate || 0) }}
          </p>

          <button
            @click="quickConvert(pair)"
            style="
              width: 100%;
              height: 34px;
              border: 1px solid #b7ded0;
              background: #e4f3ec;
              color: #0f9d6e;
              border-radius: 10px;
              font-weight: 800;
              cursor: pointer;
            "
          >
            Quick Convert
          </button>
        </div>
      </div>

      <!-- History -->
      <h2
        style="
          margin: 0 0 14px 0;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 22px;
        "
      >
        Conversion History
      </h2>

      <div
        style="
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid #e7e2d8;
          border-radius: 22px;
          min-height: 150px;
          padding: 22px;
          box-shadow: 0 16px 38px rgba(32, 32, 32, 0.08);
          box-sizing: border-box;
        "
      >
        <div
          v-if="history.length === 0"
          style="
            min-height: 120px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: #777;
            text-align: center;
          "
        >
          <div style="font-size: 32px; color: #c9c9c9;">◷</div>
          <p style="margin: 6px 0 4px 0;">No conversion history yet.</p>
          <small>Your conversions will appear here.</small>
        </div>

        <div v-else>
          <div style="display: flex; justify-content: flex-end; margin-bottom: 12px;">
            <button
              @click="clearHistory"
              style="
                border: 1px solid #ddd8cf;
                border-radius: 10px;
                background: #f4f1eb;
                padding: 8px 12px;
                cursor: pointer;
                font-weight: 700;
              "
            >
              Clear History
            </button>
          </div>

          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <thead>
              <tr style="color: #777; text-align: left;">
                <th style="padding: 10px; border-bottom: 1px solid #eee;">Date</th>
                <th style="padding: 10px; border-bottom: 1px solid #eee;">Amount</th>
                <th style="padding: 10px; border-bottom: 1px solid #eee;">From</th>
                <th style="padding: 10px; border-bottom: 1px solid #eee;">To</th>
                <th style="padding: 10px; border-bottom: 1px solid #eee;">Result</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="item in history" :key="item.id">
                <td style="padding: 10px; border-bottom: 1px solid #f1eee8;">{{ item.date }}</td>
                <td style="padding: 10px; border-bottom: 1px solid #f1eee8;">{{ item.amount }}</td>
                <td style="padding: 10px; border-bottom: 1px solid #f1eee8;">{{ item.from }}</td>
                <td style="padding: 10px; border-bottom: 1px solid #f1eee8;">{{ item.to }}</td>
                <td style="padding: 10px; border-bottom: 1px solid #f1eee8; font-weight: 800;">
                  {{ item.result }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
})

type FavoritePair = {
  from: string
  to: string
  rate?: number
}

type HistoryItem = {
  id: number
  date: string
  amount: number
  from: string
  to: string
  result: string
}

type CurrencyItem = {
  code: string
  name: string
}

type LiveRateItem = {
  code: string
  name: string
  flag: string
  rate: number
}

const FAVORITES_STORAGE_KEY = 'ratemate_manual_favorites'

const currencies = ref<CurrencyItem[]>([
  { code: 'USD', name: 'United States Dollar' },
  { code: 'PHP', name: 'Philippine Peso' },
  { code: 'EUR', name: 'Euro' },
  { code: 'JPY', name: 'Japanese Yen' },
])

const signedInUser = ref('demo')

const amount = ref(100)
const fromCurrency = ref('USD')
const toCurrency = ref('PHP')
const convertedAmount = ref<number | null>(null)
const currentRate = ref<number | null>(null)

const favoritePairs = ref<FavoritePair[]>([])
const history = ref<HistoryItem[]>([])

const liveBaseCurrency = ref('USD')
const liveSearch = ref('')
const liveBoardRates = ref<LiveRateItem[]>([])
const lastUpdated = ref('-')

const currencyFlags: Record<string, string> = {
  USD: '🇺🇸',
  PHP: '🇵🇭',
  EUR: '🇪🇺',
  JPY: '🇯🇵',
  KRW: '🇰🇷',
  GBP: '🇬🇧',
  AUD: '🇦🇺',
  CAD: '🇨🇦',
  SGD: '🇸🇬',
  CNY: '🇨🇳',
  INR: '🇮🇳',
  THB: '🇹🇭',
  MYR: '🇲🇾',
  IDR: '🇮🇩',
  HKD: '🇭🇰',
  AED: '🇦🇪',
  SAR: '🇸🇦',
  CHF: '🇨🇭',
  SEK: '🇸🇪',
  NOK: '🇳🇴',
  DKK: '🇩🇰',
  NZD: '🇳🇿',
  ZAR: '🇿🇦',
  TWD: '🇹🇼',
  VND: '🇻🇳',
  MAD: '🇲🇦',
}

const getCurrencyFlag = (code: string) => {
  return currencyFlags[code] || '🏳️'
}

const filteredLiveBoardRates = computed(() => {
  const search = liveSearch.value.toLowerCase().trim()

  if (!search) {
    return liveBoardRates.value
  }

  return liveBoardRates.value.filter((item) => {
    return item.code.toLowerCase().includes(search) || item.name.toLowerCase().includes(search)
  })
})

const isAlreadyFavorite = computed(() => {
  return favoritePairs.value.some(
    (pair) => pair.from === fromCurrency.value && pair.to === toCurrency.value
  )
})

const lastCurrencyText = computed(() => {
  const latestHistory = history.value[0]

  if (!latestHistory) {
    return 'no conversions yet'
  }

  return `${latestHistory.from} → ${latestHistory.to}`
})

const summaryCards = computed(() => {
  const latestHistory = history.value[0]

  return [
    {
      title: 'Total Conversions',
      value: history.value.length,
      caption: 'all time',
      icon: '↻',
      iconColor: '#0f9d6e',
      bg: '#e4f3ec',
      border: '#cfe8da',
    },
    {
      title: 'Favorite Pairs',
      value: favoritePairs.value.length,
      caption: 'saved',
      icon: '☆',
      iconColor: '#d9a437',
      bg: '#f6efdf',
      border: '#eadfc8',
    },
    {
      title: 'Last Currency',
      value: latestHistory ? `${latestHistory.from} → ${latestHistory.to}` : '–',
      caption: lastCurrencyText.value,
      icon: '◷',
      iconColor: '#777',
      bg: '#f1eee8',
      border: '#e2ddd4',
    },
    {
      title: 'Current Rate',
      value: formatNumber(currentRate.value || 0),
      caption: `${fromCurrency.value} → ${toCurrency.value}`,
      icon: 'ϟ',
      iconColor: '#0f9d6e',
      bg: '#ffffff',
      border: '#e7e2d8',
    },
  ]
})

const formatNumber = (value: number) => {
  return Number(value || 0).toFixed(4)
}

const formatFullDate = () => {
  return new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

const loadCurrencies = async () => {
  try {
    const response = await fetch('https://api.frankfurter.dev/v2/currencies')

    if (!response.ok) {
      throw new Error('Failed to load currencies')
    }

    const data = await response.json()

    if (Array.isArray(data)) {
      currencies.value = data
        .map((currency: any) => ({
          code: currency.iso_code || currency.code,
          name: currency.name,
        }))
        .filter((currency: CurrencyItem) => currency.code && currency.name)
        .sort((a: CurrencyItem, b: CurrencyItem) => a.code.localeCompare(b.code))
    } else {
      currencies.value = Object.entries(data)
        .map(([code, name]) => ({
          code,
          name: String(name),
        }))
        .filter((currency: CurrencyItem) => currency.code && currency.name)
        .sort((a: CurrencyItem, b: CurrencyItem) => a.code.localeCompare(b.code))
    }
  } catch (error) {
    console.error(error)

    currencies.value = [
      { code: 'USD', name: 'United States Dollar' },
      { code: 'PHP', name: 'Philippine Peso' },
      { code: 'EUR', name: 'Euro' },
      { code: 'JPY', name: 'Japanese Yen' },
    ]
  }
}

const getRate = async (from: string, to: string) => {
  if (from === to) {
    return 1
  }

  const data: any = await $fetch(`https://api.frankfurter.dev/v2/rate/${from}/${to}`)

  return Number(data.rate)
}

const refreshCurrentRate = async () => {
  try {
    currentRate.value = await getRate(fromCurrency.value, toCurrency.value)
  } catch (error) {
    console.error(error)
    currentRate.value = 0
  }
}

const convertCurrency = async () => {
  try {
    const rate = await getRate(fromCurrency.value, toCurrency.value)

    currentRate.value = rate
    convertedAmount.value = Number((amount.value * rate).toFixed(4))

    const newHistory: HistoryItem = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      amount: amount.value,
      from: fromCurrency.value,
      to: toCurrency.value,
      result: `${formatNumber(convertedAmount.value)} ${toCurrency.value}`,
    }

    history.value.unshift(newHistory)
    localStorage.setItem('ratemate_history', JSON.stringify(history.value))
  } catch (error) {
    console.error(error)
    alert('Unable to convert currency. Please try again.')
  }
}

const loadLiveBoard = async () => {
  try {
    const targetCurrencies = [
      'USD',
      'PHP',
      'EUR',
      'JPY',
      'KRW',
      'GBP',
      'AUD',
      'CAD',
      'SGD',
      'CNY',
      'INR',
      'THB',
      'MYR',
      'IDR',
      'HKD',
      'AED',
      'SAR',
      'CHF',
      'SEK',
      'NZD',
      'TWD',
      'VND',
      'ZAR',
    ].filter((code) => code !== liveBaseCurrency.value)

    const result: LiveRateItem[] = []

    for (const code of targetCurrencies) {
      try {
        const rate = await getRate(liveBaseCurrency.value, code)
        const foundCurrency = currencies.value.find((currency) => currency.code === code)

        result.push({
          code,
          name: foundCurrency?.name || code,
          flag: getCurrencyFlag(code),
          rate,
        })
      } catch (error) {
        console.error(`Failed to load ${liveBaseCurrency.value} to ${code}`, error)
      }
    }

    liveBoardRates.value = result
    lastUpdated.value = formatFullDate()
  } catch (error) {
    console.error(error)
  }
}

const updateFavoriteRates = async () => {
  for (const pair of favoritePairs.value) {
    try {
      pair.rate = await getRate(pair.from, pair.to)
    } catch (error) {
      pair.rate = 0
    }
  }

  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoritePairs.value))
}

const addToFavorites = async () => {
  if (isAlreadyFavorite.value) {
    return
  }

  const rate = await getRate(fromCurrency.value, toCurrency.value)

  favoritePairs.value.push({
    from: fromCurrency.value,
    to: toCurrency.value,
    rate,
  })

  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoritePairs.value))
}

const removeFavorite = (pairToRemove: FavoritePair) => {
  favoritePairs.value = favoritePairs.value.filter((pair) => {
    return !(pair.from === pairToRemove.from && pair.to === pairToRemove.to)
  })

  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoritePairs.value))
}

const quickConvert = async (pair: FavoritePair) => {
  fromCurrency.value = pair.from
  toCurrency.value = pair.to
  amount.value = 100

  await convertCurrency()
}

const swapCurrencies = async () => {
  const oldFrom = fromCurrency.value

  fromCurrency.value = toCurrency.value
  toCurrency.value = oldFrom

  await refreshCurrentRate()
}

const clearHistory = () => {
  history.value = []
  localStorage.setItem('ratemate_history', JSON.stringify(history.value))
}

const logout = () => {
  localStorage.removeItem('ratemate_logged_in')
  localStorage.removeItem('ratemate_user')
  localStorage.removeItem('google_user')
  localStorage.removeItem('google_token')

  const authCookie = useCookie('ratemate_auth')
  authCookie.value = null

  navigateTo('/')
}

watch([fromCurrency, toCurrency], async () => {
  await refreshCurrentRate()
})

onMounted(async () => {
  await loadCurrencies()

  const localUser = localStorage.getItem('ratemate_user')
  const googleUser = localStorage.getItem('google_user')

  if (googleUser) {
    const parsedUser = JSON.parse(googleUser)
    signedInUser.value = parsedUser.name || parsedUser.email || 'Google User'
  } else if (localUser) {
    signedInUser.value = localUser
  }

  const savedHistory = localStorage.getItem('ratemate_history')
  const savedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY)

  if (savedHistory) {
    history.value = JSON.parse(savedHistory)
  }

  if (savedFavorites) {
    favoritePairs.value = JSON.parse(savedFavorites)
  }

  await refreshCurrentRate()
  await updateFavoriteRates()
  await loadLiveBoard()
})
</script>