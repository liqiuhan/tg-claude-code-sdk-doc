import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '天工数据生产Agent调研报告',
  description: '大数据开发治理平台 Agent 项目技术调研文档',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
