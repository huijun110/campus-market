import React from 'react';
import { MOCK_ITEMS } from '../constants';
import { useNavigate } from 'react-router-dom';

const Favorites: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 pb-24">
      <header className="sticky top-0 z-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">我的收藏</h2>
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300">
            <span className="material-symbols-outlined">filter_list</span>
          </button>
        </div>
        <div className="relative w-full group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
          </div>
          <input
            className="block w-full p-4 pl-12 text-sm text-slate-900 dark:text-white bg-white dark:bg-surface-dark border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 transition-all"
            placeholder="搜索收藏"
            type="text"
          />
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-6 px-4 mt-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold rounded-full whitespace-nowrap">全部</button>
          <button className="px-4 py-2 bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm font-semibold rounded-full whitespace-nowrap">闲置中</button>
          <button className="px-4 py-2 bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm font-semibold rounded-full whitespace-nowrap">已售出</button>
          <button className="px-4 py-2 bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm font-semibold rounded-full whitespace-nowrap">降价</button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {MOCK_ITEMS.map((item, index) => (
            <div
              key={item.id}
              onClick={() => navigate(`/item/${item.id}`)}
              className="bg-white dark:bg-surface-dark rounded-2xl p-3 shadow-sm border border-slate-100 dark:border-slate-800 group relative cursor-pointer"
            >
              <button className="absolute top-2 right-2 z-10 w-8 h-8 flex items-center justify-center bg-white/80 dark:bg-black/50 backdrop-blur-sm rounded-full text-red-500 hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[20px] font-variation-settings-'FILL'-1">favorite</span>
              </button>
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-3">
                <div className="absolute bottom-2 left-2 z-10 bg-green-500/90 text-white text-[10px] font-bold px-2 py-1 rounded-md backdrop-blur-sm">AVAILABLE</div>
                <img alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={item.images[0]} />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-semibold text-slate-900 dark:text-white leading-tight line-clamp-1">{item.title}</h4>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">{item.location}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-bold text-lg text-primary">¥{item.price}</span>
                  <button className="text-xs font-semibold text-primary border border-primary/30 px-2 py-1 rounded-lg hover:bg-primary/10 transition-colors">发消息</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Favorites;
