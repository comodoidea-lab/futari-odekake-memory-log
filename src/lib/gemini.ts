import type { PlanStop } from '../types'

const STORAGE_KEY = 'futari-biyori:gemini-api-key'
const MODEL = 'gemini-2.5-flash'

export function getGeminiApiKey(): string {
  return localStorage.getItem(STORAGE_KEY) ?? ''
}

export function setGeminiApiKey(key: string) {
  if (key) {
    localStorage.setItem(STORAGE_KEY, key)
  } else {
    localStorage.removeItem(STORAGE_KEY)
  }
}

export interface PlanRequest {
  destination: string
  date: string
  pace: string
  vibes: string[]
  tripType: 'day' | 'overnight'
  wishHints: string[]
}

export interface GeneratedPlan {
  summary: string
  stops: PlanStop[]
}

interface GeminiResponse {
  candidates?: {
    content?: { parts?: { text?: string }[] }
  }[]
  error?: { message?: string }
}

export async function generatePlan(req: PlanRequest): Promise<GeneratedPlan> {
  const apiKey = getGeminiApiKey()
  if (!apiKey) {
    throw new Error('Gemini APIキーが設定されていません。')
  }

  const prompt = [
    'あなたはカップル向けのおでかけプランナーです。',
    'ふたりでゆったり過ごせる、無理のないペースのデートプランを提案してください。',
    '',
    `行き先: ${req.destination}`,
    `日付: ${req.date || '未定'}`,
    `タイプ: ${req.tripType === 'day' ? '日帰り' : '一泊'}`,
    `ペース: ${req.pace}`,
    `好みの雰囲気: ${req.vibes.join('、') || '指定なし'}`,
    req.wishHints.length > 0
      ? `ふたりの行きたい場所リスト（参考）: ${req.wishHints.join('、')}`
      : '',
    '',
    req.tripType === 'day'
      ? '10:00頃から18:00頃までの日帰りプランを5〜7個のスポットで構成してください。'
      : '1日目10:00頃から2日目16:00頃までの一泊プランを8〜10個のスポットで構成してください（2日目は時刻の前に「2日目」と付ける）。',
    '実在する場所をベースに、移動が現実的な順序で並べてください。',
  ]
    .filter(Boolean)
    .join('\n')

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              summary: {
                type: 'STRING',
                description: 'プラン全体の紹介文（80文字以内、日本語）',
              },
              stops: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    time: { type: 'STRING', description: '例: 10:00' },
                    title: { type: 'STRING', description: 'スポット名' },
                    description: {
                      type: 'STRING',
                      description: '過ごし方の説明（60文字以内、日本語）',
                    },
                    tag: {
                      type: 'STRING',
                      description: '例: #Cafe #Nature（1つだけ）',
                    },
                  },
                  required: ['time', 'title', 'description'],
                },
              },
            },
            required: ['summary', 'stops'],
          },
        },
      }),
    },
  )

  const data = (await res.json()) as GeminiResponse
  if (!res.ok) {
    throw new Error(data.error?.message ?? `Gemini APIエラー (${res.status})`)
  }

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) {
    throw new Error('Gemini APIから有効な応答が得られませんでした。')
  }

  const parsed = JSON.parse(text) as GeneratedPlan
  if (!Array.isArray(parsed.stops) || parsed.stops.length === 0) {
    throw new Error('プランの生成に失敗しました。もう一度お試しください。')
  }
  return parsed
}
