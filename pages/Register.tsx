import React from 'react';
import { useNavigate } from 'react-router-dom';

const Register: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col antialiased transition-colors duration-300 relative overflow-hidden">
        <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
            <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-[#111716] dark:text-white transition-colors">
                <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <h1 className="text-lg font-bold text-[#111716] dark:text-white tracking-tight">创建账号</h1>
            <div className="w-10"></div> 
        </header>

        <main className="flex-1 flex flex-col px-6 pt-2 pb-8 max-w-md mx-auto w-full">
            <div className="mb-8 mt-4 relative">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl pointer-events-none"></div>
                <h2 className="text-[32px] font-bold text-[#111716] dark:text-white leading-tight mb-2 relative z-10">
                    欢迎加入<br/><span className="text-primary">校园集市</span>
                </h2>
                <p className="text-[#648781] dark:text-gray-400 text-sm">
                    开启你的校园二手交易之旅，发现更多好物。
                </p>
            </div>

            <div className="space-y-5">
                <div className="group">
                    <label className="block text-xs font-semibold text-[#648781] dark:text-gray-400 mb-1.5 ml-1">昵称</label>
                    <div className="relative flex items-center">
                        <div className="absolute left-4 text-[#648781] dark:text-gray-400 group-focus-within:text-primary transition-colors duration-200 pointer-events-none flex items-center">
                            <span className="material-symbols-outlined text-[22px]">sentiment_satisfied</span>
                        </div>
                        <input className="w-full bg-white dark:bg-surface-dark text-[#111716] dark:text-white h-14 pl-12 pr-4 rounded-xl border border-[#eef2f1] dark:border-[#2a3d3a] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none shadow-sm transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600 font-medium" placeholder="请输入昵称" type="text" />
                    </div>
                </div>
                <div className="group">
                    <label className="block text-xs font-semibold text-[#648781] dark:text-gray-400 mb-1.5 ml-1">手机号</label>
                    <div className="relative flex items-center">
                        <div className="absolute left-4 text-[#648781] dark:text-gray-400 group-focus-within:text-primary transition-colors duration-200 pointer-events-none flex items-center">
                            <span className="material-symbols-outlined text-[22px]">smartphone</span>
                        </div>
                        <input className="w-full bg-white dark:bg-surface-dark text-[#111716] dark:text-white h-14 pl-12 pr-4 rounded-xl border border-[#eef2f1] dark:border-[#2a3d3a] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none shadow-sm transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600 font-medium" placeholder="请输入手机号" type="tel" />
                    </div>
                </div>
                <div className="group">
                    <label className="block text-xs font-semibold text-[#648781] dark:text-gray-400 mb-1.5 ml-1">密码</label>
                    <div className="relative flex items-center">
                        <div className="absolute left-4 text-[#648781] dark:text-gray-400 group-focus-within:text-primary transition-colors duration-200 pointer-events-none flex items-center">
                            <span className="material-symbols-outlined text-[22px]">lock</span>
                        </div>
                        <input className="w-full bg-white dark:bg-surface-dark text-[#111716] dark:text-white h-14 pl-12 pr-12 rounded-xl border border-[#eef2f1] dark:border-[#2a3d3a] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none shadow-sm transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600 font-medium" placeholder="设置密码" type="password" />
                        <button className="absolute right-4 text-[#648781] dark:text-gray-400 hover:text-[#111716] dark:hover:text-white focus:outline-none flex items-center">
                            <span className="material-symbols-outlined text-[22px]">visibility_off</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-8 flex items-start gap-3 px-1">
                <label className="checkbox-wrapper relative flex items-center cursor-pointer pt-0.5">
                    <input className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 checked:bg-primary checked:border-primary transition-all focus:ring-0 focus:ring-offset-0" type="checkbox" />
                     <span className="material-symbols-outlined absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[16px] text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">check</span>
                </label>
                <p className="text-sm text-[#648781] dark:text-gray-400 leading-snug">
                    我已阅读并同意 <a href="#" className="text-primary font-semibold hover:underline">服务条款</a> 和 <a href="#" className="text-primary font-semibold hover:underline">隐私政策</a>
                </p>
            </div>

            <div className="mt-10">
                <button
                    onClick={() => navigate('/')}
                    className="w-full bg-primary hover:brightness-105 text-white font-bold h-14 rounded-xl shadow-lg shadow-primary/30 transform active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group"
                >
                    <span>立即注册</span>
                    <span className="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                </button>
            </div>

            <div className="mt-auto pt-8 text-center">
                <p className="text-sm text-[#648781] dark:text-gray-400">
                    已有账号？ <button onClick={() => navigate('/login')} className="text-primary font-bold hover:underline ml-1">去登录</button>
                </p>
            </div>
        </main>
        
        <div className="fixed bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none z-[-1]"></div>
        <div className="fixed top-20 right-[-20%] w-[50%] h-[20%] bg-blue-400/5 rotate-12 rounded-full blur-3xl pointer-events-none z-[-1]"></div>
    </div>
  );
};

export default Register;
