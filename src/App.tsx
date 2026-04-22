import React, { useState } from 'react';
import {
  LayoutGrid, PenTool, ShieldCheck, Folder, FileSearch,
  ScanLine, Sparkles, LayoutTemplate, Copy, GitMerge,
  AlignLeft, Brush, MessagesSquare, Newspaper, Clock,
  ChevronRight, Hexagon, Zap,
  History, PenLine, PlusSquare, MoreHorizontal, ChevronUp
} from 'lucide-react';

export default function App() {
  const [activeMenu, setActiveMenu] = useState('工作台');

  return (
    <div className="flex h-screen w-full bg-[#eef2f6] font-sans text-gray-800 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[240px] bg-white border-r border-gray-100 flex flex-col shrink-0 custom-scrollbar h-full z-10 shadow-[2px_0_8px_rgba(0,0,0,0.02)]">
        {/* Logo Area */}
        <div className="h-16 flex items-center px-6 border-b border-gray-50 mb-2 mt-2">
          <div className="w-8 h-8 rounded bg-blue-700 flex items-center justify-center mr-3 shadow-sm">
            <Hexagon className="w-5 h-5 text-white fill-white/20" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">
            方寸智脑
          </span>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
          
          {/* Main Top Menu */}
          <div className="space-y-1">
            <NavItem icon={LayoutGrid} label="工作台" isActive={activeMenu === '工作台'} onClick={() => setActiveMenu('工作台')} />
            <NavItem icon={PenTool} label="公文写作" isActive={activeMenu === '公文写作'} onClick={() => setActiveMenu('公文写作')} />
            <NavItem icon={ShieldCheck} label="政务审校" isActive={activeMenu === '政务审校'} onClick={() => setActiveMenu('政务审校')} />
            <NavItem icon={Folder} label="知识库" isActive={activeMenu === '知识库'} onClick={() => setActiveMenu('知识库')} />
          </div>

          {/* Tools Menu */}
          <div>
            <h4 className="px-3 text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">工具能力</h4>
            <div className="space-y-1">
              <NavItem icon={FileSearch} label="文档审校" isActive={activeMenu === '文档审校'} onClick={() => setActiveMenu('文档审校')} />
              <NavItem icon={ScanLine} label="OCR识别" isActive={activeMenu === 'OCR识别'} onClick={() => setActiveMenu('OCR识别')} />
              <NavItem icon={Sparkles} label="智能拟办" isActive={activeMenu === '智能拟办'} onClick={() => setActiveMenu('智能拟办')} />
              <NavItem icon={LayoutTemplate} label="公文排版" isActive={activeMenu === '公文排版'} onClick={() => setActiveMenu('公文排版')} />
              <NavItem icon={Copy} label="智能查重" isActive={activeMenu === '智能查重'} onClick={() => setActiveMenu('智能查重')} />
              <NavItem icon={GitMerge} label="智能比对" isActive={activeMenu === '智能比对'} onClick={() => setActiveMenu('智能比对')} />
              <NavItem icon={AlignLeft} label="文档摘要" isActive={activeMenu === '文档摘要'} onClick={() => setActiveMenu('文档摘要')} />
              <NavItem icon={Brush} label="智能润色" isActive={activeMenu === '智能润色'} onClick={() => setActiveMenu('智能润色')} />
              <NavItem icon={MessagesSquare} label="政策问答" isActive={activeMenu === '政策问答'} onClick={() => setActiveMenu('政策问答')} />
            </div>
          </div>

          {/* Docs Menu */}
          <div>
            <h4 className="px-3 text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">公文资料</h4>
            <div className="space-y-1 mb-2">
              <NavItem icon={Newspaper} label="学习文库" isActive={activeMenu === '学习文库'} onClick={() => setActiveMenu('学习文库')} />
            </div>
          </div>
        </div>

        {/* History Area (Floating Popover Trigger) */}
        <div className="px-4 py-3 border-t border-gray-50 relative group/history z-50">
          <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-800 transition-colors">
            <div className="flex items-center space-x-3">
              <History className="w-4 h-4 text-gray-500 group-hover/history:text-blue-700 transition-colors" />
              <span>历史记录</span>
            </div>
            <ChevronUp className="w-4 h-4 text-gray-400 group-hover/history:rotate-180 transition-transform" />
          </button>
          
          {/* Upward Floating Popover */}
          <div className="absolute bottom-[calc(100%+8px)] left-2 w-[280px] bg-white rounded-2xl shadow-[0_4px_40px_rgba(0,0,0,0.12)] border border-gray-100 opacity-0 invisible group-hover/history:opacity-100 group-hover/history:visible group-hover/history:translate-y-0 translate-y-3 transition-all duration-300 z-50 overflow-hidden flex flex-col">
             <div className="p-3 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
               <h3 className="text-sm font-bold text-gray-800 ml-1">历史对话</h3>
             </div>
             <div className="max-h-[380px] overflow-y-auto custom-scrollbar p-2">
               {/* 7 Days Group */}
               <div className="text-xs font-semibold text-gray-400 px-3 py-2 tracking-wider">近7天</div>
               <div className="space-y-0.5">
                 <HistoryItem icon={PenLine} label="武汉市污水治理行动方..." />
                 <HistoryItem icon={PenLine} label="武汉市污水治理行动方..." hasMore />
                 <HistoryItem icon={PenLine} label="食品安全保障情况汇报..." badge={1} />
                 <HistoryItem icon={PenLine} label="武汉市污水治理行动方..." />
               </div>

               {/* 30 Days Group */}
               <div className="text-xs font-semibold text-gray-400 px-3 py-2 mt-2 border-t border-gray-50 pt-4 tracking-wider">近30天</div>
               <div className="space-y-0.5">
                 <HistoryItem icon={PlusSquare} label="武汉AI政策扶持说明..." />
                 <HistoryItem icon={PlusSquare} label="AI发展描述趋势分析..." />
                 <HistoryItem icon={PenLine} label="湖北省信息中心会议纪要..." />
                 <HistoryItem icon={PenLine} label="市发改委主任调研报告..." />
                 <HistoryItem icon={PenLine} label="消防专项检查总结报告..." />
               </div>
             </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium text-sm shadow-inner">
            方寸
          </div>
          <button className="w-10 h-10 rounded-full hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors">
            <Clock className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto px-10 py-8 relative">
        {/* Header */}
        <header className="mb-8 relative z-10">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">欢迎使用方寸智脑工作台</h1>
          <p className="text-gray-500 text-sm flex items-center">
            <span className="w-2 h-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
            今天适合先从一条明确写作任务开始
          </p>
        </header>

        <div className="max-w-[1400px] space-y-6 relative z-10">
          {/* Top 4 Function Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <ActionCard
              title="公文写作" desc="按场景构思，规范成文" icon={PenTool}
              bgStyle="from-blue-50/60 to-indigo-50/60" hoverIconColor="text-blue-700"
            />
            <ActionCard
              title="文档审校" desc="内容风险审核与修改" icon={FileSearch}
              bgStyle="from-sky-50/60 to-blue-50/60" hoverIconColor="text-sky-700"
            />
            <ActionCard
              title="知识问答" desc="针对知识库进行智能问答" icon={MessagesSquare}
              bgStyle="from-indigo-50/60 to-blue-50/60" hoverIconColor="text-indigo-700"
            />
            <ActionCard
              title="文档摘要" desc="快速提取文档核心信息" icon={AlignLeft}
              bgStyle="from-cyan-50/60 to-sky-50/60" hoverIconColor="text-cyan-700"
            />
          </section>

          {/* Article Column (3-column layout) */}
          <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] relative overflow-hidden group/session">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-2">
                <div className="bg-blue-100 p-1.5 rounded-lg">
                  <Newspaper className="w-5 h-5 text-blue-700" />
                </div>
                <h2 className="text-lg font-bold text-gray-800">学习文库</h2>
              </div>
              <button className="text-sm text-blue-700 hover:text-blue-800 flex items-center font-medium transition-colors">
                更多 <ChevronRight className="w-4 h-4 ml-0.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ArticleList 
                title="总书记讲话" 
                articles={[
                  { title: "市委树立和践行正确政绩观...", date: "2026-04-20" },
                  { title: "深化公积金改革 赋能惠民...", date: "2026-04-20" },
                  { title: "[云梦] 云梦县举行世界读书...", date: "2026-04-20" },
                  { title: "[孝南] 孝南区推动基层政务...", date: "2026-04-20" },
                  { title: "鄂城区3000余商户“家门口...", date: "2026-04-20" },
                ]} 
              />
              <ArticleList 
                title="政策解读" 
                articles={[
                  { title: "关于工资，这些知识请知晓！", date: "2026-04-11" },
                  { title: "这个社区户籍人口为零，全...", date: "2026-04-11" },
                  { title: "小雨中雨大雨，马上到武汉！", date: "2026-04-06" },
                  { title: "武汉医保重要调整！4月1日...", date: "2026-04-01" },
                  { title: "在滨江数创大走廊上破题都...", date: "2026-04-01" },
                ]} 
              />
              <ArticleList 
                title="工作动态" 
                articles={[
                  { title: "全市数字政府建设推进会召...", date: "2026-03-25" },
                  { title: "优化营商环境，我们在行动", date: "2026-03-22" },
                  { title: "基层治理现代化创新实践区...", date: "2026-03-20" },
                  { title: "高质量发展专项调研报告发布", date: "2026-03-18" },
                  { title: "政务公开工作年度考核居前列", date: "2026-03-15" },
                ]} 
              />
            </div>
            
            {/* Minimalist carousel dots */}
            <div className="flex justify-center items-center mt-6 space-x-2">
              <div className="w-6 h-2 rounded-full bg-blue-600"></div>
              <div className="w-2 h-2 rounded-full bg-gray-200"></div>
              <div className="w-2 h-2 rounded-full bg-gray-200"></div>
            </div>
          </section>

          {/* Agent Square */}
          <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
             <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-2">
                <div className="bg-blue-50 p-1.5 rounded-lg">
                  <Hexagon className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-lg font-bold text-gray-800">智能体广场</h2>
              </div>
              <button className="text-sm text-blue-700 hover:text-blue-800 flex items-center font-medium transition-colors">
                更多智能体 <ChevronRight className="w-4 h-4 ml-0.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <AgentCard title="OCR识别" icon={ScanLine} />
              <AgentCard title="文档查重" icon={Copy} />
              <AgentCard title="公文排版" icon={LayoutTemplate} />
              <AgentCard title="文档摘要" icon={AlignLeft} />
              <AgentCard title="政策问答" icon={MessagesSquare} />
            </div>

            <div className="flex justify-center items-center mt-6 space-x-2">
              <div className="w-6 h-2 rounded-full bg-blue-600"></div>
              <div className="w-2 h-2 rounded-full bg-gray-200"></div>
              <div className="w-2 h-2 rounded-full bg-gray-200"></div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

// Sidebar Item Component
function NavItem({ icon: Icon, label, isActive, onClick }: { icon: any, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
        isActive 
        ? 'bg-blue-50 text-blue-800' 
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-600'}`} />
      <span>{label}</span>
      {isActive && (
        <span className="ml-auto w-1.5 h-4 rounded-full bg-blue-700 block shadow-[0_0_8px_rgba(29,78,216,0.4)]"></span>
      )}
    </button>
  );
}

// Top Action Card Component (Implementation of hover and background requirements)
function ActionCard({ title, desc, icon: Icon, bgStyle, hoverIconColor }: { title: string, desc: string, icon: any, bgStyle: string, hoverIconColor: string }) {
  return (
    <div className={`group relative overflow-hidden bg-white rounded-2xl border border-gray-100 p-6 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300`}>
      {/* Decorative gradient overlay that becomes visible on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${bgStyle} opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out`}></div>
      
      {/* Abstract large icon mask acting as background pattern */}
      <div className="absolute -right-4 -bottom-4 w-32 h-32 opacity-0 group-hover:opacity-[0.04] transition-all duration-500 group-hover:-rotate-12 group-hover:scale-110 pointer-events-none">
        <Icon className="w-full h-full text-black" />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-4">
           {/* Normal state icon wrapper, morphs beautifully on hover */}
           <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 group-hover:bg-white group-hover:shadow-sm transition-all duration-300">
             <Icon className={`w-6 h-6 transition-colors duration-300 ${hoverIconColor} group-hover:scale-110`} />
           </div>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-1.5 transition-colors group-hover:text-blue-900">{title}</h3>
        <p className="text-sm text-gray-500 mt-auto">{desc}</p>
        
        {/* Little interactive arrow */}
        <div className="absolute right-6 bottom-6 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          <ChevronRight className={`w-5 h-5 ${hoverIconColor}`} />
        </div>
      </div>
    </div>
  );
}

// Article List Column
function ArticleList({ title, articles }: { title: string, articles: {title: string, date: string}[] }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-base font-bold text-gray-800 border-b border-gray-100 pb-3 mb-3 relative">
        {title}
        {/* Subtle decorative underline */}
        <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-blue-700 rounded-full"></span>
      </h3>
      <ul className="space-y-3">
        {articles.map((item, idx) => (
          <li key={idx} className="flex items-center justify-between group cursor-pointer">
            <span className="text-sm text-gray-600 truncate mr-4 group-hover:text-blue-700 transition-colors flex-1">
              {item.title}
            </span>
            <span className="text-xs text-gray-400 font-mono whitespace-nowrap shrink-0 group-hover:text-blue-500 transition-colors">{item.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Agent Card Component
function AgentCard({ title, icon: Icon }: { title: string, icon: any }) {
  return (
    <div className="group relative bg-white border border-gray-200 rounded-xl p-5 cursor-pointer 
                    hover:border-blue-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      
      {/* Decorative dynamic background for Agent Card */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-100 to-transparent opacity-0 group-hover:opacity-40 rounded-bl-full transition-opacity duration-300"></div>
      
      <div className="flex flex-col items-center justify-center space-y-3 relative z-10">
        <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 group-hover:text-blue-700 group-hover:bg-blue-50 transition-all duration-300">
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">{title}</span>
      </div>
    </div>
  );
}

// History Item Component (For the floating hover list)
function HistoryItem({ icon: Icon, label, hasMore, badge }: { icon: any, label: string, hasMore?: boolean, badge?: number }) {
  return (
    <button className="w-full flex items-center px-3 py-2.5 rounded-xl hover:bg-blue-50/50 text-left group/item transition-colors">
      <Icon className="w-4 h-4 text-gray-400 mr-3 shrink-0 group-hover/item:text-blue-600 transition-colors" />
      <span className="text-sm text-gray-700 truncate flex-1 group-hover/item:text-gray-900">{label}</span>
      {hasMore && (
        <MoreHorizontal className="w-4 h-4 text-gray-400 opacity-0 group-hover/item:opacity-100 hover:text-blue-700 transition-all ml-2 shrink-0" />
      )}
      {badge !== undefined && (
        <span className="w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ml-2 shrink-0 shadow-sm leading-none">
          {badge}
        </span>
      )}
    </button>
  );
}
