import './globals.css'

export const metadata = {
  title: 'FitWave Studio',
  description: 'FitWave Studio - Train Smarter, Live Stronger',
}

const RootLayout = ({children}: {children: React.ReactNode}) => (
  <html lang="en">
    <body>{children}</body>
  </html>
)

export default RootLayout
