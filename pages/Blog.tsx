import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';

const posts = [
  {
    id: '1',
    slug: 'ai-automation-small-business-guide',
    title: 'The Ultimate Guide to AI Automation for Small Business (2025)',
    excerpt: 'Discover how SMBs are reducing overhead by 40% using simple no-code automation tools. A complete roadmap for founders.',
    category: 'Strategy',
    date: 'Oct 12, 2024'
  },
  {
    id: '2',
    slug: 'ai-crm-real-estate',
    title: 'Top 5 AI CRM Integrations for Real Estate Agents',
    excerpt: 'Stop chasing cold leads. Learn how top agents are using AI to automatically nurture leads and book showings while they sleep.',
    category: 'Industry Focus',
    date: 'Oct 08, 2024'
  },
  {
    id: '3',
    slug: 'chatbot-vs-virtual-assistant',
    title: 'AI Chatbots vs. Virtual Assistants: Cost Benefit Analysis',
    excerpt: 'We crunched the numbers. See where AI outperforms human VAs and where you still need a human touch.',
    category: 'Comparison',
    date: 'Sep 28, 2024'
  }
];

const Blog: React.FC = () => {
  return (
    <Layout>
       <SEOHead 
        title="AI Knowledge Hub | NexusAI" 
        description="Expert insights, guides, and case studies on implementing AI automation in your business."
      />
      
      <div className="bg-gray-50 py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-dark-900 mb-4">Knowledge Hub</h1>
          <p className="text-gray-600 max-w-2xl text-lg">
            Practical guides and strategies for implementing AI in your workflows. No hype, just ROI.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {posts.map((post) => (
              <article key={post.id} className="flex flex-col group">
                <div className="mb-4">
                  <span className="text-brand-600 font-semibold text-sm">{post.category}</span>
                  <span className="text-gray-400 text-sm mx-2">•</span>
                  <span className="text-gray-500 text-sm">{post.date}</span>
                </div>
                <h2 className="text-2xl font-bold text-dark-900 mb-3 group-hover:text-brand-600 transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <Link to={`/blog/${post.slug}`} className="text-brand-600 font-medium hover:underline inline-flex items-center">
                  Read Article
                </Link>
              </article>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-brand-50 p-6 rounded-xl border border-brand-100">
              <h3 className="font-bold text-dark-900 mb-2">Free Strategy Call</h3>
              <p className="text-sm text-gray-600 mb-4">
                Not sure which tool is right for you? Book a 15-minute audit.
              </p>
              <Link to="/strategy-call" className="block w-full bg-brand-600 text-white text-center py-2 rounded-lg font-medium hover:bg-brand-700 transition">
                Book Now
              </Link>
            </div>

            <div>
              <h3 className="font-bold text-dark-900 mb-4 border-b pb-2">Topic Clusters</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/blog" className="hover:text-brand-600">Automation Basics (5)</Link></li>
                <li><Link to="/blog" className="hover:text-brand-600">CRM & Sales (3)</Link></li>
                <li><Link to="/blog" className="hover:text-brand-600">Customer Support (4)</Link></li>
                <li><Link to="/blog" className="hover:text-brand-600">Tools & Software (8)</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Blog;