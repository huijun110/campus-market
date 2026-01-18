import React from 'react';
import { useNavigate } from 'react-router-dom';

const StudentVerification: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">学生身份认证</h2>
          <div className="w-10 h-10"></div>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-6 px-6 pt-4 pb-32">
        <section className="bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 flex gap-4 items-start">
          <div className="w-10 h-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary-dark dark:text-primary">
            <span className="material-symbols-outlined">verified_user</span>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">为什么要认证?</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">认证通过后，您的个人主页将显示“已认证学生”徽章，能显著提高闲置物品的成交率。</p>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          {['姓名', '学号', '所在学院', '所在年级', '所在专业'].map((label) => (
            <div key={label} className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-800 dark:text-slate-200 ml-1">{label}</label>
              <input className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" placeholder={`请输入${label}`} type="text" />
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-2">
          <label className="text-sm font-bold text-slate-800 dark:text-slate-200 ml-1">上传学生证照片</label>
          <div className="relative group w-full aspect-[16/10] bg-white dark:bg-surface-dark border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-primary/10 flex items-center justify-center mb-3 transition-colors">
              <span className="material-symbols-outlined text-[32px] text-slate-400 dark:text-slate-500 group-hover:text-primary transition-colors">add_a_photo</span>
            </div>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 group-hover:text-primary transition-colors">点击上传图片</p>
            <p className="text-xs text-slate-400 mt-1">需清晰显示姓名与照片</p>
            <input className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" type="file" />
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 p-4 pb-8 max-w-md mx-auto">
        <button className="w-full bg-primary hover:bg-primary-dark text-slate-900 font-bold text-lg py-3.5 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
          提交审核
        </button>
      </div>
    </div>
  );
};

export default StudentVerification;
