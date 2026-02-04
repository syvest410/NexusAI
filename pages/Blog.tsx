import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import { ArrowLeft, Calendar, Clock, Tag, ChevronRight } from 'lucide-react';

// Enhanced Data Structure with Full Content
const posts = [
  {
    id: '1',
    slug: 'ai-automation-small-business-guide',
    title: 'The Ultimate Guide to AI Automation for Small Business (2025)',
    excerpt: 'Why stitching together 10 different tools is killing your productivity. The case for unified "Business-in-a-Box" platforms.',
    category: 'Strategy',
    date: 'Oct 12, 2024',
    readTime: '8 min read',
    content: `
      <p>The business landscape in 2025 has shifted. The old way was buying subscriptions for Mailchimp ($50), Calendly ($15), ClickFunnels ($147), and a separate CRM ($100). That is <strong>$300+/month</strong> for a disconnected tech stack.</p>
      
      <h2>The "All-In-One" Revolution</h2>
      <p>Smart founders are moving to unified platforms. Our top recommendation for small business automation is <strong>HighLevel</strong>. It replaces virtually every tool mentioned above for a single price.</p>
      
      <h3>Why Consolidation Matters</h3>
      <ul>
        <li><strong>Unified Data:</strong> Your email marketing knows exactly what stage the lead is in the CRM.</li>
        <li><strong>Automated Triggers:</strong> "If they click the link in the email, send an SMS and move deal stage to 'Hot'."</li>
        <li><strong>Cost Savings:</strong> You stop paying the "API Tax" (Zapier tasks) to move data between apps.</li>
      </ul>

      <h2>Step 1: The "Low Hanging Fruit" Audit</h2>
      <p>Before you subscribe, audit your time. We recommend the "3 R's" framework:</p>
      <ol>
        <li><strong>Repetitive:</strong> Do you do it more than 3 times a week?</li>
        <li><strong>Rules-Based:</strong> Does it follow a strict logic?</li>
        <li><strong>Robot-Ready:</strong> Does it require empathy, or just accuracy?</li>
      </ol>
      <p>If a task is Repetitive and Rules-Based, let HighLevel handle it.</p>

      <h2>Case Study: The Local Dentist</h2>
      <p>We migrated a dental practice from a 5-tool stack to HighLevel. We set up an AI "Missed Call Text Back" workflow. If the office missed a call, the AI instantly texted: <em>"Hey, sorry we missed you! Are you looking to book a cleaning?"</em></p>
      <p><strong>Result:</strong> They recovered <strong>$12,000/month</strong> in otherwise lost appointments.</p>
    `
  },
  {
    id: '2',
    slug: 'ai-crm-real-estate',
    title: 'HighLevel vs HubSpot: Which AI CRM is Right for You?',
    excerpt: 'A brutally honest comparison between the SMB powerhouse and the Enterprise giant. Which one handles AI automation better?',
    category: 'Comparison',
    date: 'Oct 08, 2024',
    readTime: '6 min read',
    content: `
      <p>In Real Estate and High-Ticket sales, "Speed to Lead" is the only metric that matters. You need a CRM that doesn't just store data, but <strong>acts</strong> on it.</p>

      <h2>Option A: HighLevel (The SMB Hero)</h2>
      <p><strong>Best for:</strong> Agencies, Realtors, Local Businesses, and teams under 20.</p>
      <p>HighLevel shines because the AI is "baked in" for action. You can build a "Snapshot" (a pre-built website + automation + email sequence) and deploy it in minutes.</p>
      <blockquote>"HighLevel is less of a database and more of an automated sales employee."</blockquote>

      <h2>Option B: HubSpot (The Scale King)</h2>
      <p><strong>Best for:</strong> Tech Startups, Large Corps, and teams over 50.</p>
      <p>HubSpot is unmatched for data integrity and reporting. If you need complex lead scoring (e.g., "Lead visited pricing page 3 times + is from a Fortune 500 company"), HubSpot is the winner.</p>

      <h2>The Verdict</h2>
      <p>If you want to <strong>build quickly and automate sales</strong> without a dev team, go with <a href="/go/gohighlevel" class="text-brand-600 underline">HighLevel</a>.</p>
      <p>If you need <strong>deep reporting and enterprise compliance</strong>, go with <a href="/go/hubspot" class="text-brand-600 underline">HubSpot</a>.</p>
    `
  },
  {
    id: '3',
    slug: 'chatbot-vs-virtual-assistant',
    title: 'AI Chatbots vs. Virtual Assistants: Cost Benefit Analysis',
    excerpt: 'We crunched the numbers. Why hiring a VA for Level 1 support is costing you 10x more than a trained AI Agent.',
    category: 'Analysis',
    date: 'Sep 28, 2024',
    readTime: '10 min read',
    content: `
      <p>The most common question we get: <em>"Should I hire a VA from the Philippines or install an AI Chatbot?"</em></p>
      <p>The answer used to be "Human." But with tools like <strong>CustomGPT.ai</strong>, the math has changed.</p>

      <h2>The Cost Breakdown</h2>
      <div class="overflow-x-auto my-6">
        <table class="min-w-full text-left text-sm whitespace-nowrap">
          <thead class="uppercase tracking-wider border-b-2 border-gray-200 bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-4">Metric</th>
              <th scope="col" class="px-6 py-4">Human VA</th>
              <th scope="col" class="px-6 py-4">CustomGPT.ai</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-100">
              <th scope="row" class="px-6 py-4 font-medium text-gray-900">Monthly Cost</th>
              <td class="px-6 py-4 text-gray-500">$1,200 - $2,500</td>
              <td class="px-6 py-4 text-gray-500">$50 - $499</td>
            </tr>
            <tr class="border-b border-gray-100">
              <th scope="row" class="px-6 py-4 font-medium text-gray-900">Availability</th>
              <td class="px-6 py-4 text-gray-500">40 hours/week</td>
              <td class="px-6 py-4 text-gray-500">168 hours/week (24/7)</td>
            </tr>
             <tr class="border-b border-gray-100">
              <th scope="row" class="px-6 py-4 font-medium text-gray-900">Training Time</th>
              <td class="px-6 py-4 text-gray-500">2 - 4 Weeks</td>
              <td class="px-6 py-4 text-gray-500">1 Hour (Upload PDFs)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>The "Hallucination" Problem is Solved</h2>
      <p>Old chatbots guessed. Platforms like <strong>CustomGPT</strong> use RAG (Retrieval Augmented Generation). They <em>only</em> answer based on the documents you upload. If the answer isn't in your policy doc, it says "I don't know, let me connect you to a human."</p>

      <h2>The Hybrid Model</h2>
      <p>The most profitable businesses use a hybrid model. The AI acts as the "Triager." It answers 80% of the repetitive queries instantly. It routes the complex 20% to your human team.</p>
      <p><strong>Result:</strong> Your customers get instant answers, and your payroll decreases.</p>
    `
  }
];

const Blog: React.FC = () => {
  const { slug } = useParams();

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // --- SINGLE POST VIEW ---
  if (slug) {
    const post = posts.find(p => p.slug === slug);
    
    if (!post) {
      return (
        <Layout>
           <div className="min-h-[50vh] flex flex-col items-center justify-center">
              <h2 className="text-2xl font-bold text-dark-900 mb-4">Article Not Found</h2>
              <Link to="/blog" className="text-brand-600 hover:underline flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" /> Return to Knowledge Hub
              </Link>
           </div>
        </Layout>
      );
    }

    return (
      <Layout>
        <SEOHead 
          title={post.title} 
          description={post.excerpt}
          canonical={`https://nexusai.demo/blog/${post.slug}`}
        />
        
        <article className="bg-white">
          {/* Progress / Breadcrumb Header */}
          <div className="border-b border-gray-100 bg-gray-50/50 sticky top-20 z-10 backdrop-blur-sm">
             <div className="max-w-3xl mx-auto px-4 py-4">
                <Link to="/blog" className="inline-flex items-center text-sm text-gray-500 hover:text-brand-600 font-medium transition-colors">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back to Knowledge Hub
                </Link>
             </div>
          </div>

          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
            {/* Meta Header */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
                <span className="bg-brand-50 text-brand-700 px-3 py-1 rounded-full font-semibold text-xs border border-brand-100 uppercase tracking-wide">
                  {post.category}
                </span>
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5" /> {post.date}</span>
                <span className="flex items-center"><Clock className="w-4 h-4 mr-1.5" /> {post.readTime}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-dark-900 leading-tight mb-6">
                {post.title}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed border-l-4 border-brand-500 pl-6 italic">
                {post.excerpt}
              </p>
            </div>

            {/* Main Content */}
            <div 
              className="prose prose-lg prose-slate max-w-none prose-headings:text-dark-900 prose-a:text-brand-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl"
              dangerouslySetInnerHTML={{ __html: post.content }} 
            />

            {/* Article Footer / CTA */}
            <div className="mt-16 border-t border-gray-100 pt-12">
              <div className="bg-dark-900 rounded-2xl p-8 md:p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2 group-hover:opacity-30 transition-opacity"></div>
                
                <div className="relative z-10 text-center">
                  <h3 className="text-2xl font-bold text-white mb-4">Need help implementing this strategy?</h3>
                  <p className="text-brand-100 mb-8 max-w-lg mx-auto">
                    Don't waste hours trying to figure out the tech. Our team can build this exact workflow for your business in less than 48 hours.
                  </p>
                  <Link 
                    to="/strategy-call" 
                    className="inline-flex items-center bg-white text-dark-900 font-bold py-3 px-8 rounded-xl hover:bg-brand-50 transition-colors"
                  >
                    Book Implementation Call <ChevronRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </Layout>
    );
  }

  // --- LIST VIEW (Default) ---
  return (
    <Layout>
       <SEOHead 
        title="AI Knowledge Hub | NexusAI" 
        description="Expert insights, guides, and case studies on implementing AI automation in your business."
      />
      
      <div className="bg-gray-50 py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">Knowledge Hub</h1>
          <p className="text-gray-600 max-w-2xl text-xl leading-relaxed">
            Practical guides and strategies for implementing AI in your workflows. No hype, just ROI.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {posts.map((post) => (
              <article key={post.id} className="flex flex-col bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                <div className="mb-4 flex items-center space-x-3 text-sm">
                  <span className="text-brand-700 font-bold bg-brand-50 px-3 py-1 rounded-full text-xs uppercase tracking-wide">{post.category}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">{post.date}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">{post.readTime}</span>
                </div>
                <h2 className="text-2xl font-bold text-dark-900 mb-4 group-hover:text-brand-600 transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <Link to={`/blog/${post.slug}`} className="text-brand-600 font-bold hover:underline inline-flex items-center mt-auto">
                  Read Full Article <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </article>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-dark-900 p-8 rounded-2xl text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
              <h3 className="text-xl font-bold mb-3 relative z-10">Free Strategy Audit</h3>
              <p className="text-brand-100 text-sm mb-6 relative z-10">
                Not sure which tool is right for you? Book a 15-minute audit with a senior automation architect.
              </p>
              <Link to="/strategy-call" className="block w-full bg-brand-600 text-white text-center py-3 rounded-xl font-bold hover:bg-brand-500 transition relative z-10 shadow-lg shadow-brand-900/50">
                Book Audit Now
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-dark-900 mb-4 pb-2 border-b border-gray-100">Popular Topics</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><Link to="/blog" className="flex justify-between items-center hover:text-brand-600 group"><span>Automation Strategy</span> <span className="bg-gray-100 text-gray-500 py-0.5 px-2 rounded-full text-xs group-hover:bg-brand-100 group-hover:text-brand-700 transition">5</span></Link></li>
                <li><Link to="/blog" className="flex justify-between items-center hover:text-brand-600 group"><span>CRM & Sales</span> <span className="bg-gray-100 text-gray-500 py-0.5 px-2 rounded-full text-xs group-hover:bg-brand-100 group-hover:text-brand-700 transition">3</span></Link></li>
                <li><Link to="/blog" className="flex justify-between items-center hover:text-brand-600 group"><span>Customer Support</span> <span className="bg-gray-100 text-gray-500 py-0.5 px-2 rounded-full text-xs group-hover:bg-brand-100 group-hover:text-brand-700 transition">4</span></Link></li>
                <li><Link to="/blog" className="flex justify-between items-center hover:text-brand-600 group"><span>Tools & Software</span> <span className="bg-gray-100 text-gray-500 py-0.5 px-2 rounded-full text-xs group-hover:bg-brand-100 group-hover:text-brand-700 transition">8</span></Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Blog;