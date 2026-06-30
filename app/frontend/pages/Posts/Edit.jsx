import { useForm, Link } from '@inertiajs/react'
import Layout from '../../components/Layout'
import PostForm from '../../components/PostForm'

export default function Edit({ post }) {
  const form = useForm({
    title: post.title,
    body: post.body,
    published_at: post.published_at,
    pictures: [],
  })

  function submit(e) {
    e.preventDefault()
    form.patch(`/posts/${post.id}`, { forceFormData: true })
  }

  return (
    <Layout>
      <div className="post-form-page">
        <h1>Edit Post</h1>
        <PostForm form={form} post={post} isEdit onSubmit={submit} />
        <p><Link href={`/posts/${post.id}`}>← Cancel</Link></p>
      </div>
    </Layout>
  )
}
