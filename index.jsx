import Head from 'next/head'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Philosophy from '../components/Philosophy'
import Services from '../components/Services'
import ROIEmbed from '../components/ROIEmbed'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Pillar &amp; Pax Advisory Group — Systems Architecture for the Modern Enterprise</title>
        <meta
          name="description"
          content="Pillar & Pax Advisory Group designs autonomous, scalable systems for high-growth enterprise CEOs and private equity-backed firms. New York · Philadelphia."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Nav />

      <main>
        <Hero />
        <Philosophy />
        <Services />
        <ROIEmbed />
      </main>

      <Footer />
    </>
  )
}
