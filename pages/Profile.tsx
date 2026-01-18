import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CURRENT_USER } from '../constants';

const Profile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 pb-24">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">个人中心</h2>
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      <section className="flex flex-col items-center pt-2 px-4">
        <div className="relative group cursor-pointer">
          <div className="w-28 h-28 rounded-full p-1 border-2 border-primary/30">
            <div className="w-full h-full rounded-full overflow-hidden bg-slate-200 shadow-md">
              <img alt="User profile" className="w-full h-full object-cover" src={CURRENT_USER.avatar} />
            </div>
          </div>
          <button className="absolute bottom-0 right-1 w-8 h-8 flex items-center justify-center bg-primary text-slate-900 rounded-full border-4 border-background-light dark:border-background-dark shadow-sm">
            <span className="material-symbols-outlined text-[16px] font-bold">edit</span>
          </button>
        </div>
        <div className="text-center mt-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{CURRENT_USER.name}</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">{CURRENT_USER.department}</p>
          {CURRENT_USER.verified && (
            <div className="mt-3 inline-flex items-center gap-1.5 bg-primary/10 text-primary-dark dark:text-primary px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border border-primary/20">
              <span className="material-symbols-outlined text-[16px] font-variation-settings-'FILL'-1">verified</span>
              已认证学生
            </div>
          )}
        </div>
      </section>

      <section className="px-4">
        <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-700/50 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex flex-col items-center gap-1 px-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">24</span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">累计卖出</span>
          </div>
          <div className="flex flex-col items-center gap-1 px-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">5</span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">正在买</span>
          </div>
          <div className="flex flex-col items-center gap-1 px-2">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">4.9</span>
              <span className="material-symbols-outlined text-yellow-400 text-[20px] font-variation-settings-'FILL'-1">star</span>
            </div>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">评分</span>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 px-4">
        {[
          { label: '我发布的', sub: '管理发布的商品', icon: 'storefront', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', path: '/profile/listings' },
          { label: '购买记录', sub: '查看历史订单', icon: 'shopping_bag', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', path: '/profile/purchases' },
          { label: '学生认证', sub: '重新验证学生身份', icon: 'school', color: 'text-primary-dark dark:text-primary', bg: 'bg-primary/10 dark:bg-primary/20', path: '/verify' },
          { label: '账号设置', sub: '隐私、通知、安全', icon: 'manage_accounts', color: 'text-slate-500 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-slate-800', path: '/settings' }
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className="flex items-center justify-between w-full p-4 bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all active:scale-[0.99] group"
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center ${item.color}`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div className="text-left">
                <h4 className="font-bold text-slate-900 dark:text-white">{item.label}</h4>
                <p className="text-xs text-slate-400">{item.sub}</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
          </button>
        ))}
        
        <button
            onClick={() => navigate('/login')}
            className="mt-4 w-full py-3 text-red-500 font-semibold text-sm hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
        >
          退出登录
        </button>
      </section>
    </div>
  );
};

export default Profile;
