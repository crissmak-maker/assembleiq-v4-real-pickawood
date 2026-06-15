import './globals.css'

export const metadata = {
  title: 'AssembleIQ v4',
  description: 'Premium interactive assembly guide demo'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
