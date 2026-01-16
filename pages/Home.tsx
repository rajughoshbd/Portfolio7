
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  Search, 
  ChevronRight, 
  TrendingUp, 
  Users, 
  Star,
  ExternalLink
} from 'lucide-react';
import { SERVICES, INITIAL_CASE_STUDIES, TESTIMONIALS, INITIAL_BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';
import * as Icons from 'lucide-react';

const Home: React.FC = () => {
  const [latestPosts, setLatestPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
    setLatestPosts([...storedPosts, ...INITIAL_BLOG_POSTS].slice(0, 3));
  }, []);

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-slate-100/50 skew-x-12 translate-x-20 rounded-l-[100px] hidden md:block" />
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-8 animate-fadeIn">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm">
                <TrendingUp size={16} />
                <span>#1 SEO Agency in Bangladesh</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                Raju Ghosh – <span className="text-primary">Best SEO Expert</span> in Bangladesh
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
                Unlock unstoppable organic growth with data-driven <span className="font-bold text-slate-900">On-Page</span>, <span className="font-bold text-slate-900">Technical SEO</span>, and <span className="font-bold text-slate-900">AI-Powered</span> search strategies.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:-translate-y-1">
                  Book Free Consultation
                </Link>
                <a href="https://wa.me/8801723512512" className="bg-white border-2 border-primary text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary hover:text-white transition-all">
                  WhatsApp Chat
                </a>
              </div>
              <div className="flex items-center space-x-6 text-slate-500 font-medium">
                <div className="flex items-center space-x-2"><CheckCircle className="text-secondary" size={20} /> <span>White-Hat SEO</span></div>
                <div className="flex items-center space-x-2"><CheckCircle className="text-secondary" size={20} /> <span>100+ Projects Done</span></div>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img src="https://picsum.photos/seed/seo-expert/800/800" alt="Raju Ghosh SEO Specialist" className="w-full h-auto" />
              </div>
              {/* Floating badges */}
              <div className="absolute -bottom-6 -left-6 bg-secondary text-primary font-black px-6 py-4 rounded-2xl shadow-xl z-20 animate-bounce">
                7+ Years Exp.
              </div>
              <div className="absolute top-10 -right-4 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600"><TrendingUp /></div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Traffic Increase</p>
                  <p className="text-lg font-bold">450.8%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-secondary font-black tracking-widest uppercase text-sm">Professional Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900">Comprehensive SEO Solutions</h3>
            <p className="text-lg text-slate-500">Tailored strategies to outrank competitors and stay ahead of algorithmic shifts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => {
              const IconComponent = (Icons as any)[service.icon] || Search;
              return (
                <div key={service.id} className="group p-8 rounded-3xl border border-slate-100 hover:border-primary/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white flex flex-col h-full">
                  <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <IconComponent size={32} />
                  </div>
                  <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                  <p className="text-slate-500 mb-6 flex-grow">{service.description}</p>
                  <Link to="/services" className="text-primary font-bold flex items-center group/link">
                    Learn More <ChevronRight size={18} className="ml-1 transform group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-secondary font-black tracking-widest uppercase text-sm">Our Success Stories</h2>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900">Results Driven SEO</h3>
            </div>
            <Link to="/portfolio" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all flex items-center">
              View All Projects <ChevronRight size={20} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {INITIAL_CASE_STUDIES.map((study) => (
              <div key={study.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group">
                <div className="relative h-64 overflow-hidden">
                  <img src={study.image} alt={study.client} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl font-black text-primary text-sm shadow-md">
                    {study.client}
                  </div>
                </div>
                <div className="p-8 space-y-6">
                  <h4 className="text-2xl font-bold group-hover:text-primary transition-colors">{study.title}</h4>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                    {study.metrics.map((m, idx) => (
                      <div key={idx}>
                        <p className="text-primary font-black text-2xl leading-none">{m.value}</p>
                        <p className="text-slate-400 text-xs uppercase font-bold tracking-wider mt-1">{m.label}</p>
                        <p className="text-green-600 text-[10px] font-bold mt-0.5">{m.growth}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <div className="flex justify-center mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="text-secondary fill-secondary mx-0.5" size={24} />)}
              </div>
              <h3 className="text-4xl font-black">Trusted by Business Leaders</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 relative">
                  <div className="text-primary opacity-20 absolute top-8 right-8">
                    <Icons.Quote size={60} />
                  </div>
                  <p className="text-lg italic text-slate-600 mb-8 relative z-10 leading-relaxed">
                    "{t.content}"
                  </p>
                  <div className="flex items-center space-x-4">
                    <img src={t.image} alt={t.name} className="w-14 h-14 rounded-2xl object-cover shadow-lg" />
                    <div>
                      <h5 className="font-bold text-slate-900">{t.name}</h5>
                      <p className="text-slate-500 text-sm">{t.role}, {t.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts Preview */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-secondary font-black tracking-widest uppercase text-sm">SEO Knowledge Base</h2>
            <h3 className="text-4xl font-black">Learn From My Expertise</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map(post => (
              <Link to={`/blog/${post.slug}`} key={post.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100">
                <div className="h-48 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{post.category}</span>
                  <h4 className="text-xl font-bold mt-2 mb-3 group-hover:text-primary transition-colors">{post.title}</h4>
                  <p className="text-slate-500 text-sm line-clamp-2">{post.excerpt}</p>
                  <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-slate-400 text-xs">{post.date}</span>
                    <span className="text-primary font-bold text-xs flex items-center">Read Article <ChevronRight size={14} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[40px] p-12 md:p-20 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <Icons.Grid size={200} className="absolute -top-20 -left-20" />
              <Icons.Circle size={300} className="absolute -bottom-40 -right-40" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-6xl font-black">Ready to Dominate the First Page?</h2>
              <p className="text-xl text-primary-100 opacity-90">
                Stop losing customers to your competitors. Get a professional SEO audit and custom strategy that works.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="bg-secondary text-primary font-black px-10 py-5 rounded-2xl text-xl hover:scale-105 transition-transform">
                  Get Your Free Consultation
                </Link>
                <a href="https://wa.me/8801723512512" className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold px-10 py-5 rounded-2xl text-xl hover:bg-white/20 transition-all">
                  Contact via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
