export const metadata = {
  title: 'Kabola Digital Hub - Sanity Studio',
  description: 'Sistem manajemen konten untuk web Kabola Digital Hub',
  robots: { index: false, follow: false },
}

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div style={{ margin: 0, padding: 0, height: '100vh' }}>
      {children}
    </div>
  )
}
