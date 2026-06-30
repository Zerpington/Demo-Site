import { Link, usePage } from '@inertiajs/react'
import Layout from '../../components/Layout'

function SimpleFormat({ text }) {
  const paragraphs = (text || '').split(/\n\n+/)
  return paragraphs.map((para, i) => (
    <p key={i}>
      {para.split('\n').map((line, j, arr) => (
        <span key={j}>
          {line}
          {j < arr.length - 1 && <br />}
        </span>
      ))}
    </p>
  ))
}

export default function About({ page }) {
  const { auth, logo_url } = usePage().props

  return (
    <Layout>
      <div className="about-page">
        <div className="about-hero">
          <img src={logo_url} alt="Zerpington" className="about-logo" />
          <h1>{page.title}</h1>
        </div>

        <div className="about-body">
          <SimpleFormat text={page.content} />
        </div>

        {auth?.user && (
          <div className="about-actions">
            <Link href="/about/edit" className="nav-btn">Edit</Link>
          </div>
        )}
      </div>
    </Layout>
  )
}
