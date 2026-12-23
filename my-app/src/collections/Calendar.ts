import { GlobalConfig } from 'payload'

// 「はなたねカレンダー」に表示する画像。月ごとに登録する（同じ月に複数枚も可）
export const Calendar: GlobalConfig = {
  slug: 'calendar',
  label: 'カレンダー',
  access: {
    read: () => true,
  },
  admin: {
    group: '更新コンテンツ',
    description:
      'サイトの「はなたねカレンダー」に表示する画像を、月ごとに登録します。行を追加して「対象月」と画像を選んでください。トップページでは今月の画像が表示され、過去の月にも戻れます。同じ月に複数の画像を登録すると、登録順に縦に並べて表示されます。画像は自動で WebP に変換されます。',
  },
  fields: [
    {
      name: 'images',
      label: '月ごとの画像',
      type: 'array',
      fields: [
        {
          name: 'month',
          label: '対象月',
          type: 'date',
          required: true,
          admin: {
            description: '年と月を選んでください（日付は何日でも構いません）。',
            date: {
              pickerAppearance: 'monthOnly',
              displayFormat: 'yyyy年M月',
            },
          },
        },
        { name: 'image', label: '画像', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
