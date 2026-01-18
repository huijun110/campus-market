import React from 'react';
import { useNavigate } from 'react-router-dom';

const Publish: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col min-h-screen w-full bg-background-light dark:bg-background-dark pb-28">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6 bg-background-light dark:bg-background-dark sticky top-0 z-20 backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full hover:bg-gray-200 dark:hover:bg-surface-dark transition-colors text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">发布闲置</h1>
        <button className="text-sm font-semibold text-primary px-2 hover:opacity-80 transition-opacity">草案</button>
      </div>

      <div className="flex-1 px-5 space-y-6">
        {/* Photo Upload */}
        <div className="relative w-full group cursor-pointer mt-2">
          <div className="absolute inset-0 bg-primary/20 rounded-2xl rotate-2 transform scale-[0.98] transition-transform group-hover:rotate-3 group-hover:scale-100"></div>
          <div className="relative aspect-[4/3] rounded-2xl bg-surface-light dark:bg-surface-dark border-2 border-dashed border-primary/40 flex flex-col items-center justify-center gap-3 transition-transform hover:-translate-y-1 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-[#11211e] flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl font-variation-settings-'FILL'-1">add_a_photo</span>
            </div>
            <div className="text-center">
              <p className="font-bold text-base text-gray-800 dark:text-gray-100">添加图片</p>
              <p className="text-xs font-medium text-gray-400 mt-1">光线好 = 卖得快 📸</p>
            </div>
            <div className="absolute top-4 right-4 bg-primary/10 text-primary-darker px-2 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase border border-primary/20">
              已添加 0/5
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-soft space-y-5">
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">你要卖什么？</label>
            <input
              className="w-full bg-slate-50 dark:bg-[#11211e] border-none rounded-xl px-4 py-3.5 text-base font-medium placeholder-gray-400 focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark transition-all"
              placeholder="例如：微积分课本"
              type="text"
            />
          </div>
          <div className="flex items-end gap-4">
            <div className="flex-1 space-y-2">
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">价格</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">¥</span>
                <input
                  className="w-full bg-slate-50 dark:bg-[#11211e] border-none rounded-xl pl-8 pr-4 py-3.5 text-base font-medium placeholder-gray-400 focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark transition-all"
                  placeholder="0.00"
                  type="number"
                />
              </div>
            </div>
            <div className="pb-2">
              <label className="relative flex items-center gap-3 cursor-pointer group/toggle p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-[#11211e] transition-colors">
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">可议价</span>
                <div className="relative inline-flex h-7 w-12 items-center rounded-full bg-gray-200 dark:bg-gray-700 transition-colors duration-300 has-[:checked]:bg-primary">
                  <span className="translate-x-1 inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-300 has-[:checked]:translate-x-6"></span>
                  <input className="sr-only has-[:checked]:translate-x-6" type="checkbox" />
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Category & Details */}
        <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-soft space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between ml-1">
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300">分类</label>
              <button className="text-xs text-primary font-semibold">查看全部</button>
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
              {['书籍 📚', '数码 💻', '家具 🪑', '服装 👕'].map((cat, i) => (
                <button
                  key={cat}
                  className={`shrink-0 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    i === 0
                      ? 'bg-primary text-[#11211e] shadow-sm ring-1 ring-primary'
                      : 'bg-slate-50 dark:bg-[#11211e] text-gray-600 dark:text-gray-400 font-medium hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">成色与详情</label>
            <textarea
              className="w-full bg-slate-50 dark:bg-[#11211e] border-none rounded-xl p-4 text-sm leading-relaxed placeholder-gray-400 focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark resize-none min-h-[120px]"
              placeholder="书上有划线吗？屏幕有划痕吗？如实描述能建立信任！"
            ></textarea>
          </div>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">建议交易地点</label>
          <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-2 shadow-soft">
            <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-[#11211e] transition-colors text-left group">
              <div
                className="h-12 w-12 shrink-0 rounded-lg bg-cover bg-center shadow-inner relative overflow-hidden"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD5LzwXQ21D4q6QzKIihgiwfRYfsaamQlV-L3fOdkzYtVPTiME0wEVk_5oNtcOVYZ8cRC_wmJgkGOFGRyNy-SPeYirNyDFAOk5dHYiLfMbQf8z9EmxZAHcY5P9IP9kmXyGE60YKnCWxJgaFsmkzga8sVyOSkjWWuz9vvhV09G4oZNfAsUl_1TWeLQ0SNJFq50odB3iZCTcYzmi7QXqPceAsQ4OajKQMx0NmaSEoG2UH8N1_eGZ0JynqMdjKhxmepYHfDQ44OTmgTvU')" }}
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm text-gray-800 dark:text-gray-200 truncate group-hover:text-primary transition-colors">选择校内地点</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">热门：总图书馆，学生会</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-slate-50 dark:bg-[#11211e] flex items-center justify-center group-hover:bg-white dark:group-hover:bg-surface-dark transition-colors">
                <span className="material-symbols-outlined text-gray-400 group-hover:text-primary text-xl">expand_more</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 pb-8 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 max-w-md mx-auto z-30">
        <button className="w-full bg-primary hover:brightness-105 active:scale-[0.98] text-[#11211e] font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 group">
          确认发布
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default Publish;
