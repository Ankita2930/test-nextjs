import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ maxWidth: 640, margin: '80px auto', textAlign: 'center' }}>
      <h1>Next.js Test App</h1>
      <p>App Router, two pages.</p>
      <Link href="/about">Go to About</Link>
    </main>
  )
}
