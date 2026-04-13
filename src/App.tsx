import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { OIC_DOCUMENTATION } from './content';
import Mermaid from './components/Mermaid';
import { BookOpen, ExternalLink, ChevronRight, Layout, Database, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { id: 'foundation', label: 'Module 1: Foundation', icon: Database },
    { id: 'core-dev', label: 'Module 2: Core Dev', icon: Zap },
    { id: 'ebs-patterns', label: 'Module 3: EBS Patterns', icon: Layout },
    { id: 'fusion-integration', label: 'Module 4: Fusion Integration', icon: Database },
    { id: 'advanced-topics', label: 'Module 5: Advanced Topics', icon: ShieldCheck },
    { id: 'real-world', label: 'Module 6: Real-World Project', icon: Layout },
    { id: 'group-a', label: 'Integrations Group A', icon: ChevronRight },
    { id: 'group-b', label: 'Integrations Group B', icon: ChevronRight },
    { id: 'group-c', label: 'Integrations Group C', icon: ChevronRight },
    { id: 'group-d', label: 'Integrations Group D', icon: ChevronRight },
    { id: 'group-e', label: 'Integrations Group E', icon: ChevronRight },
  ];

  const filteredNavItems = navItems.filter(item => 
    item.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-orange-100 selection:text-orange-900">
      {/* Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-50 p-3 bg-slate-900 text-white rounded-full shadow-lg hover:bg-slate-800 transition-all"
        aria-label="Back to top"
      >
        <ChevronRight className="w-6 h-6 -rotate-90" />
      </button>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Layout className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">OIC <span className="text-orange-600">Hub</span></span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#foundation" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors">Foundation</a>
              <a href="#fusion-integration" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors">Fusion</a>
              <a href="#advanced-topics" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors">Advanced</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-all shadow-sm">
                <BookOpen className="w-4 h-4" />
                Documentation
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block lg:col-span-1 sticky top-28 h-[calc(100vh-8rem)] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-slate-200">
            <div className="space-y-6 pb-8">
              <div>
                <div className="mb-4">
                  <input 
                    type="text" 
                    placeholder="Search topics..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                  />
                </div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">On this page</h3>
                <nav className="space-y-1">
                  {filteredNavItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="group flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all"
                    >
                      <item.icon className="w-4 h-4 text-slate-400 group-hover:text-orange-500" />
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
              
              <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                <h4 className="text-sm font-bold text-orange-900 mb-2">Need Help?</h4>
                <p className="text-xs text-orange-800 leading-relaxed mb-4">
                  Access the official Oracle documentation for deeper insights into OIC implementation.
                </p>
                <a 
                  href="https://docs.oracle.com/en/cloud/paas/application-integration/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-orange-600 hover:text-orange-700"
                >
                  Official Docs <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </aside>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="prose prose-slate prose-orange max-w-none"
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => {
                    const text = children?.toString().toLowerCase() || '';
                    let id = '';
                    if (text.includes('module 1')) id = 'foundation';
                    else if (text.includes('module 2')) id = 'core-dev';
                    else if (text.includes('module 3')) id = 'ebs-patterns';
                    else if (text.includes('module 4')) id = 'fusion-integration';
                    else if (text.includes('module 5')) id = 'advanced-topics';
                    else if (text.includes('module 6')) id = 'real-world';
                    else if (text.includes('group a')) id = 'group-a';
                    else if (text.includes('group b')) id = 'group-b';
                    else if (text.includes('group c')) id = 'group-c';
                    else if (text.includes('group d')) id = 'group-d';
                    else if (text.includes('group e')) id = 'group-e';
                    
                    return (
                      <h1 id={id} className="text-4xl font-extrabold text-slate-900 tracking-tight mb-8 scroll-mt-24">
                        {children}
                      </h1>
                    );
                  },
                  h2: ({ children }) => (
                    <h2 className="text-2xl font-bold text-slate-800 mt-12 mb-6 border-b border-slate-200 pb-2 scroll-mt-24">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => (
                    <p className="text-slate-600 leading-relaxed mb-6">
                      {children}
                    </p>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc list-inside space-y-2 mb-6 text-slate-600">
                      {children}
                    </ul>
                  ),
                  blockquote: ({ children }) => (
                    <div className="my-8 p-6 bg-blue-50 border-l-4 border-blue-500 rounded-r-xl italic text-blue-900">
                      {children}
                    </div>
                  ),
                  code: ({ node, inline, className, children, ...props }: any) => {
                    const match = /language-(\w+)/.exec(className || '');
                    const content = String(children).replace(/\n$/, '');
                    
                    if (!inline && match && match[1] === 'mermaid') {
                      return <Mermaid chart={content} />;
                    }
                    
                    return (
                      <code className={`${inline ? 'bg-slate-100 px-1.5 py-0.5 rounded text-orange-600 font-mono text-sm' : 'block bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-sm overflow-x-auto my-6'}`} {...props}>
                        {children}
                      </code>
                    );
                  },
                  hr: () => <hr className="my-12 border-slate-200" />,
                }}
              >
                {OIC_DOCUMENTATION}
              </ReactMarkdown>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center">
                <Layout className="text-white w-4 h-4" />
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900">OIC Hub</span>
            </div>
            <p className="text-sm text-slate-500">
              © 2024 OIC Documentation Hub. Prepared for Senior Technical Writers.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
