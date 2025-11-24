'use client'

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import NavigationBar from '@/components/NavigationBar'
import TopBar from '@/components/TopBar'
import Footer from '@/components/Footer'
import SocialSidebar from '@/components/social/SocialSidebar'
import { Calendar, Clock, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from 'lucide-react'
import { getBlogPostById, getRelatedBlogPosts } from '@/data/blog'

export default function BlogPostPage() {
  const params = useParams()
  const router = useRouter()
  const post = getBlogPostById(params.id)
  const relatedPosts = getRelatedBlogPosts(params.id, 3)

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog Post Not Found</h1>
          <button
            onClick={() => router.push('/blog')}
            className="bg-[#93c15f] text-white px-6 py-2 rounded-lg hover:bg-[#7ba84f]"
          >
            Back to Blog
          </button>
        </div>
      </div>
    )
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const handleShare = async (platform) => {
    const url = typeof window !== 'undefined' ? window.location.href : ''
    const text = post.title
    const shareUrl = encodeURIComponent(url)
    const shareText = encodeURIComponent(text)

    let shareLink = ''
    switch (platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`
        break
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`
        break
      case 'linkedin':
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`
        break
      default:
        return
    }

    window.open(shareLink, '_blank', 'width=600,height=400')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />
      <NavigationBar />
      <SocialSidebar />

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pt-40">
        <button
          onClick={() => router.back()}
          className="flex items-center text-[#718ba1] hover:text-[#718ba1]/80 mb-6"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Blog
        </button>
      </div>

      {/* Blog Post Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Header Image */}
        <div className="relative h-96 mb-8 rounded-lg overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-6 left-6">
            <span className="bg-[#93c15f] text-white px-4 py-2 rounded-full text-sm font-semibold">
              {post.category}
            </span>
          </div>
        </div>

        {/* Post Header */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {post.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Author Info */}
          <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
            <img
              src={post.authorImage}
              alt={post.author}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <p className="text-lg font-semibold text-gray-900">{post.author}</p>
              <p className="text-sm text-gray-600">{post.authorRole}</p>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="flex items-center gap-4 mt-6">
            <span className="text-gray-600 font-medium">Share:</span>
            <button
              onClick={() => handleShare('facebook')}
              className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              aria-label="Share on Facebook"
            >
              <Facebook size={20} />
            </button>
            <button
              onClick={() => handleShare('twitter')}
              className="p-2 rounded-full bg-blue-400 text-white hover:bg-blue-500 transition-colors"
              aria-label="Share on Twitter"
            >
              <Twitter size={20} />
            </button>
            <button
              onClick={() => handleShare('linkedin')}
              className="p-2 rounded-full bg-blue-700 text-white hover:bg-blue-800 transition-colors"
              aria-label="Share on LinkedIn"
            >
              <Linkedin size={20} />
            </button>
          </div>
        </header>

        {/* Post Content */}
        <div 
          className="blog-content mb-12"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-12 pb-8 border-b border-gray-200">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-[#93c15f] hover:text-white transition-colors cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <article
                  key={relatedPost.id}
                  onClick={() => router.push(`/blog/${relatedPost.id}`)}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs text-[#93c15f] font-semibold">{relatedPost.category}</span>
                    <h3 className="text-lg font-bold text-gray-900 mt-2 mb-2 group-hover:text-[#93c15f] transition-colors line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{relatedPost.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </article>

      <Footer />
    </div>
  )
}

