import React from 'react';
import { useNavigate } from 'react-router-dom';

const Review: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-6 pb-2 border-b border-transparent transition-all">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors -ml-2 text-slate-700 dark:text-slate-300">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h2 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">评价交易物品</h2>
          <div className="w-10 h-10"></div>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col gap-4 px-4 pt-4 pb-32">
        <div className="flex gap-4 bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 items-center">
            <div className="w-16 h-16 shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden relative border border-slate-100 dark:border-slate-700">
                <img alt="Book" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAxT8kv44-OQZwsxKy2Dvi8pXevyaPAmEji5skKxWXsoVVZG0bMcwI-ruE1y6k0Fi1H8SQDzuRjgYnDRCNIBPfoquElQXrOd1RuRuys0Fbjz6gSAtyR2uz8G6s1SmsPoJC1v83pV6WJyFnSD2HxgVtqBJZz08BDE6Br3Crg3iAccGSun3Y8s3Ehc8QIaTQyzMwACDMhIcHdfmL2egmeleM98Ox8CEEFvppAFciPlIX7v3ExrqgFT6TFkvkkTeRpCncKqJ0JSdK4bg"/>
            </div>
            <div className="flex flex-col justify-center flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 dark:text-white truncate text-base leading-snug mb-1">高等数学（同济第七版）上下册</h3>
                <span className="font-extrabold text-lg text-slate-900 dark:text-white">¥15.00</span>
            </div>
        </div>
        
        <div className="flex flex-col bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 gap-6">
            <div className="flex flex-col items-center gap-4 py-2">
                <span className="text-base font-bold text-slate-900 dark:text-white">交易体验</span>
                <div className="flex gap-3">
                    {[1, 2, 3, 4].map(i => (
                         <button key={i} className="focus:outline-none transform active:scale-90 transition-transform">
                            <span className="material-symbols-outlined text-[40px] text-yellow-400 font-variation-settings-'FILL'-1">star</span>
                        </button>
                    ))}
                    <button className="focus:outline-none transform active:scale-90 transition-transform">
                        <span className="material-symbols-outlined text-[40px] text-slate-200 dark:text-slate-700 font-variation-settings-'FILL'-1">star</span>
                    </button>
                </div>
                <p className="text-xs font-medium text-slate-400">非常满意，无可挑剔</p>
            </div>
            <div className="w-full">
                <textarea className="w-full h-40 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white dark:focus:bg-slate-800 transition-all resize-none" placeholder="说说你的交易感受吧，对其他同学很有帮助哦..."></textarea>
            </div>
            <div className="h-px bg-slate-100 dark:bg-slate-800 w-full"></div>
            <label className="flex items-center gap-3 cursor-pointer group w-fit select-none">
                <div className="relative flex items-center">
                    <input type="checkbox" className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 checked:bg-primary checked:border-primary transition-all focus:ring-0 focus:ring-offset-0" />
                    <span className="material-symbols-outlined absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[16px] text-slate-900 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">check</span>
                </div>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">匿名评价</span>
            </label>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 pb-safe z-30 max-w-md mx-auto">
        <button className="w-full bg-primary hover:bg-primary-dark text-slate-900 text-base font-bold py-4 rounded-full shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[20px]">rate_review</span>
            提交评价
        </button>
      </div>
    </div>
  );
};

export default Review;
