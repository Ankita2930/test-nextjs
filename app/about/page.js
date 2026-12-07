import Link from 'next/link'

export default function About() {
  return (
    <main style={{ maxWidth: 640, margin: '80px auto', textAlign: 'center' }}>
      <h1>About page</h1>
      <Link href="/">Back home</Link>
    </main>
  )
}
