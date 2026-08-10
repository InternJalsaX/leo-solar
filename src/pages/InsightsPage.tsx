import React, { useState } from 'react';
import { insightsData } from '../data/insightsData';
import type { InsightArticle } from '../data/insightsData';
import { Sparkles, Clock, ArrowRight, X } from 'lucide-react';

export const InsightsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  const categories = ['All', 'Technology', 'Economics', 'Policy', 'Guides'];

  const filteredArticles = selectedCategory === 'All'
    ? insightsData
    : insightsData.filter(a => a.category === selectedCategory);

  return (
    <div className="space-y-12 pb-16 bg-white">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-amber-400 border border-slate-700 rounded-full text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            EDITORIAL RESOURCE CENTER
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            Solar Technology & Economics Insights
          </h1>
          <p className="text-slate-300 text-base max-w-2xl">
            In-depth engineering analyses, tax depreciation economics, N-type TOPCon module guides, and DISCOM policy updates.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                selectedCategory === cat
                  ? 'bg-[#0077C8] text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Article Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article) => (
            <article 
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="card-engineering rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-[10px] font-bold font-mono px-2.5 py-1 rounded">
                    {article.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 font-heading group-hover:text-[#0077C8] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0077C8]">
                <span>Read Full Analysis</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Modal Article Reader */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-10 relative space-y-6">
            
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-800 p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-3">
              <span className="bg-sky-50 text-[#0077C8] text-xs font-bold font-mono px-3 py-1 rounded">
                {activeArticle.category} • {activeArticle.readTime}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
                {activeArticle.title}
              </h2>
              <div className="text-xs text-slate-500 font-mono">
                Published by {activeArticle.author} • {activeArticle.date}
              </div>
            </div>

            <div className="h-64 rounded-xl overflow-hidden">
              <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-4 text-slate-700 text-sm leading-relaxed border-t border-slate-100 pt-4">
              {activeArticle.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-between items-center text-xs">
              <span className="font-mono text-slate-400">LEO Solar Technical Resources</span>
              <button
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 bg-slate-900 text-white font-bold rounded-lg"
              >
                Close Article
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
