import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_ITEMS } from '../constants';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
               <span className="material-symbols-outlined text-white text-[22px]">storefront</span>
            </div>
            <div>
               <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-1">
                 校园集市
                 <span className="w-2 h-2 rounded-full bg-primary"></span>
               </h1>
               <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-widest uppercase">
                 Campus Market
               </p>
            </div>
          </div>
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 relative hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors active:scale-95">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-surface-dark"></span>
          </button>
        </div>
        <div className="relative w-full group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
          </div>
          <input
            className="block w-full p-4 pl-12 text-sm text-slate-900 dark:text-white bg-white dark:bg-surface-dark border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 transition-all"
            placeholder="搜索课本、家具、数码..."
            type="text"
          />
        </div>
      </header>

      {/* Categories */}
      <section className="px-4 mt-2">
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: 'menu_book', label: '课本教材', bg: 'bg-blue-50 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400', id: 'books' },
            { icon: 'laptop_mac', label: '数码电子', bg: 'bg-purple-50 dark:bg-purple-900/30', text: 'text-purple-600 dark:text-purple-400', id: 'electronics' },
            { icon: 'bed', label: '宿舍生活', bg: 'bg-orange-50 dark:bg-orange-900/30', text: 'text-orange-600 dark:text-orange-400', id: 'lifestyle' },
            { icon: 'sports_basketball', label: '运动户外', bg: 'bg-green-50 dark:bg-green-900/30', text: 'text-green-600 dark:text-green-400', id: 'sports' },
          ].map((item) => (
            <button 
              key={item.label} 
              onClick={() => navigate(`/category/${item.id}`)}
              className="flex items-center gap-3 p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-transparent hover:border-primary/30 transition-all active:scale-95 group"
            >
              <div className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center ${item.text} group-hover:brightness-95 transition-colors`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <span className="font-bold text-sm text-slate-800 dark:text-slate-100">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Hot Items */}
      <section>
        <div className="flex items-center justify-between px-4 mb-3">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">校园热门</h3>
            <span className="text-lg">🔥</span>
          </div>
          <button className="text-sm font-semibold text-primary hover:text-primary/80">查看全部</button>
        </div>
        <div className="flex overflow-x-auto gap-4 px-4 pb-4 no-scrollbar snap-x snap-mandatory">
          {MOCK_ITEMS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/item/${item.id}`)}
              className="snap-start shrink-0 w-44 flex flex-col gap-2 p-3 bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                {item.tags[0] && (
                  <div className="absolute top-2 left-2 z-10 bg-yellow-400 text-slate-900 text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                    {item.tags[0]}
                  </div>
                )}
                <img
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  src={item.images[0]}
                />
              </div>
              <div className="px-1">
                <h4 className="font-semibold text-slate-900 dark:text-white truncate">{item.title}</h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-bold text-primary">¥{item.price}</span>
                  <span className="text-xs text-slate-400 truncate max-w-[60px]">{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Feed */}
      <section className="px-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">最新发布</h3>
        <div className="columns-2 gap-4 space-y-4">
          {MOCK_ITEMS.map((item) => (
             <div
              key={item.id}
              onClick={() => navigate(`/item/${item.id}`)}
              className="break-inside-avoid bg-white dark:bg-surface-dark rounded-2xl p-3 shadow-sm border border-slate-100 dark:border-slate-800 mb-4 group cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="relative w-full aspect-auto rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-3">
                <img
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500"
                  src={item.images[0]}
                />
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-slate-900 dark:text-white leading-tight">{item.title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">{item.description}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-bold text-lg text-primary">¥{item.price}</span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium bg-slate-50 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                     <span className="material-symbols-outlined text-[10px]">apartment</span>
                     <span className="truncate max-w-[50px]">{item.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;