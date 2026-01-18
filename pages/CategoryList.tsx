import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_ITEMS } from '../constants';

const CategoryList: React.FC = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const categoryConfig: Record<string, { title: string; dataCategory: string }> = {
    'books': { title: '课本教材', dataCategory: 'Books' },
    'electronics': { title: '数码电子', dataCategory: 'Electronics' },
    'lifestyle': { title: '宿舍生活', dataCategory: 'Furniture' },
    'sports': { title: '运动户外', dataCategory: 'Sports' },
  };

  const config = categoryConfig[categoryId || ''];
  const title = config ? config.title : '商品列表';
  const items = config ? MOCK_ITEMS.filter(item => item.category === config.dataCategory) : [];

  return (
    <div className="flex flex-col gap-4 pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-6 pb-2 border-b border-transparent">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors -ml-2 text-slate-700 dark:text-slate-300">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">{title}</h2>
           <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors -mr-2 text-slate-700 dark:text-slate-300">
            <span className="material-symbols-outlined">filter_list</span>
          </button>
        </div>
        
        {/* Quick Filters (Mock) */}
         <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 mt-2">
          <button className="px-4 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold rounded-full whitespace-nowrap">全部</button>
          <button className="px-4 py-1.5 bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold rounded-full whitespace-nowrap">价格最低</button>
          <button className="px-4 py-1.5 bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold rounded-full whitespace-nowrap">最新发布</button>
          <button className="px-4 py-1.5 bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold rounded-full whitespace-nowrap">距离最近</button>
        </div>
      </header>

      <main className="flex-1 px-4">
        {items.length === 0 ? (
           <div className="flex flex-col items-center justify-center py-32 text-slate-400">
             <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[40px] opacity-50">search_off</span>
             </div>
             <p className="text-base font-bold text-slate-600 dark:text-slate-300">暂无此类物品</p>
             <p className="text-xs mt-1">去看看其他分类吧</p>
           </div>
        ) : (
            <div className="grid grid-cols-2 gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/item/${item.id}`)}
                  className="bg-white dark:bg-surface-dark rounded-2xl p-3 shadow-sm border border-slate-100 dark:border-slate-800 group relative cursor-pointer hover:shadow-md transition-all"
                >
                  <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-3">
                    <img alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={item.images[0]} />
                    <div className="absolute bottom-2 left-2 z-10 bg-black/40 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md">
                        {item.condition}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-slate-900 dark:text-white leading-tight line-clamp-1">{item.title}</h4>
                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                        <span className="material-symbols-outlined text-[12px]">location_on</span>
                        <span className="truncate">{item.location}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-bold text-lg text-primary">¥{item.price}</span>
                      <button className="w-6 h-6 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors">
                          <span className="material-symbols-outlined text-[16px]">favorite</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
        )}
      </main>
    </div>
  );
};

export default CategoryList;