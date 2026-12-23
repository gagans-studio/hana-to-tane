import type { Calendar } from '@/payload-types'
import { currentMonthKeyJst } from './event-range'
import { monthKeyFromDate, pickInitialMonth, type CalendarImageItem } from './calendar-image'

// CMS の登録内容を、カレンダー画像セクションに渡す形（月ごと・同じ月は複数枚可）に直す
export function toCalendarImageProps(rows: Calendar['images']) {
  const items: CalendarImageItem[] = []
  for (const row of rows ?? []) {
    const media = row.image
    if (!row.month || !media || typeof media !== 'object' || !media.url) continue
    const monthKey = monthKeyFromDate(row.month)
    items.push({
      monthKey,
      url: media.url,
      alt: `はなたねカレンダー ${monthKey.slice(0, 4)}年${Number(monthKey.slice(5))}月`,
      width: media.width || 1920,
      height: media.height || 1080,
    })
  }
  const now = new Date()
  return {
    items,
    initialMonth: pickInitialMonth(
      items.map((i) => i.monthKey),
      now,
    ),
    currentMonth: currentMonthKeyJst(now),
  }
}
