import React from 'react';
import { useNavigate } from 'react-router-dom';

const PurchaseHistory: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4 pb-24">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-6 pb-2 border-b border-transparent">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors -ml-2 text-slate-700 dark:text-slate-300">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h2 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">购买记录</h2>
          <div className="w-10 h-10"></div>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-4 px-4 pt-2">
        <div className="flex flex-col bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 gap-4 group">
            <div className="flex gap-4 cursor-pointer">
                <div className="w-24 h-24 shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden relative border border-slate-100 dark:border-slate-700">
                    <img alt="Book" className="w-full h-full object-cover transition-transform group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAxT8kv44-OQZwsxKy2Dvi8pXevyaPAmEji5skKxWXsoVVZG0bMcwI-ruE1y6k0Fi1H8SQDzuRjgYnDRCNIBPfoquElQXrOd1RuRuys0Fbjz6gSAtyR2uz8G6s1SmsPoJC1v83pV6WJyFnSD2HxgVtqBJZz08BDE6Br3Crg3iAccGSun3Y8s3Ehc8QIaTQyzMwACDMhIcHdfmL2egmeleM98Ox8CEEFvppAFciPlIX7v3ExrqgFT6TFkvkkTeRpCncKqJ0JSdK4bg"/>
                </div>
                <div className="flex flex-col flex-1 justify-between py-0.5">
                    <div>
                        <div className="flex justify-between items-start">
                            <h3 className="font-bold text-slate-900 dark:text-white line-clamp-2 text-sm leading-snug mb-1">高等数学（同济第七版）上下册 - 9成新笔记全</h3>
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                            <div className="w-4 h-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold">
                                <span className="material-symbols-outlined text-[12px]">person</span>
                            </div>
                            <span className="text-xs text-slate-500 dark:text-slate-400">数学系学霸</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">2023-11-05 14:30</p>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                        <span className="font-extrabold text-lg text-slate-900 dark:text-white">¥15.00</span>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-100 dark:border-slate-700/50 pt-3 flex justify-end items-center gap-3">
                <span className="text-xs text-slate-400 mr-auto flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-green-500">check_circle</span>
                    交易成功
                </span>
                <button className="px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">联系卖家</button>
                <button onClick={() => navigate('/review/1')} className="px-4 py-1.5 rounded-full bg-primary text-slate-900 text-xs font-bold shadow-sm shadow-primary/20 hover:brightness-110 active:scale-95 transition-all">去评价</button>
            </div>
        </div>
      </main>
    </div>
  );
};

export default PurchaseHistory;
