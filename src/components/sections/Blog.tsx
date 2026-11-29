import BlogCard from '@/components/blog/BlogCard'
import Link from 'next/link'
import { getPosts } from '@/lib/blog'
import FadeInSection from '@/components/layouts/FadeInSection'
import Heading1 from '@/components/ui/heading/Heading1'

export default async function BlogSection() {
  const posts = await getPosts()
  return (
    <FadeInSection className='min-h-[calc(100vh-320px)]' maxWidthClass='md:max-w-screen-lg'>
      <Heading1 className='animate-fade-in text-ink pb-2'>Blog</Heading1>
      <p className='animate-fade-in text-muted pb-0 [--fade-in-delay:200ms]'>
        Notes on software engineering and web development.{' '}
        <Link href='/blog/rss' className='text-signal font-semibold hover:underline'>
          RSS feed
        </Link>
        .
      </p>
      <div className='animate-fade-in mt-8 [--fade-in-delay:300ms]'>
        {posts.map(post => (
          <BlogCard key={post.slug} {...post} />
        ))}
      </div>
    </FadeInSection>
  )
}
