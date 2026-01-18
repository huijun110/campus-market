import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 pb-safe pt-2 max-w-md mx-auto">
      <div className="flex justify-around items-end h-16 pb-2">
        <button
          onClick={() => navigate('/')}
          className={`flex flex-col items-center justify-center gap-1 w-16 transition-colors ${
            isActive('/') ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
        >
          <span className={`material-symbols-outlined text-[28px] ${isActive('/') ? "font-variation-settings-'FILL'-1" : ''}`}>home</span>
          <span className="text-[10px] font-medium">首页</span>
        </button>

        <button
          onClick={() => navigate('/favorites')}
          className={`flex flex-col items-center justify-center gap-1 w-16 transition-colors ${
            isActive('/favorites') ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
        >
          <span className={`material-symbols-outlined text-[26px] ${isActive('/favorites') ? "font-variation-settings-'FILL'-1" : ''}`}>favorite</span>
          <span className="text-[10px] font-medium">收藏</span>
        </button>

        <div className="relative -top-6">
          <button
            onClick={() => navigate('/publish')}
            className="flex items-center justify-center w-14 h-14 bg-primary rounded-full shadow-lg shadow-primary/40 text-white transform transition-transform hover:scale-105 active:scale-95"
          >
            <span className="material-symbols-outlined text-[28px]">add</span>
          </button>
        </div>

        <button
          onClick={() => navigate('/messages')}
          className={`flex flex-col items-center justify-center gap-1 w-16 transition-colors relative ${
            isActive('/messages') ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
        >
          <span className={`material-symbols-outlined text-[26px] ${isActive('/messages') ? "font-variation-settings-'FILL'-1" : ''}`}>chat</span>
          <span className="text-[10px] font-medium">聊天</span>
          {!isActive('/messages') && (
            <span className="absolute top-0 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-surface-dark"></span>
          )}
        </button>

        <button
          onClick={() => navigate('/profile')}
          className={`flex flex-col items-center justify-center gap-1 w-16 transition-colors ${
            isActive('/profile') ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
        >
          {isActive('/profile') ? (
             <div className="w-7 h-7 rounded-full overflow-hidden ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-surface-dark">
               <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmeqx-1AW2EUGbb1B7TQ7sZdfJp5C94Pzj1wXdyIjedT0nuKQzONMtMqU4DnE1ZmLEVzZgFxVXoYXrPcMCwDbEbn0ZY4oJUlsVtAaqsrTrEhRnA6LlXCS9BgKalpYJ96XyDGscw_4bHJeUm7_KgXv5Zyoi5_eTPuSctjrtqL7dnn8UfcsaFl-1vO8mOLmatLfk1gpuGjtygySVtvQJ4bVzNVzCBD2u29c6WhKKGNvyyjUNnkuzaoWyuJddy5ELPA_DXHhF8Yp3TAc" />
             </div>
          ) : (
            <div className="w-7 h-7 rounded-full overflow-hidden bg-slate-200">
              <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmeqx-1AW2EUGbb1B7TQ7sZdfJp5C94Pzj1wXdyIjedT0nuKQzONMtMqU4DnE1ZmLEVzZgFxVXoYXrPcMCwDbEbn0ZY4oJUlsVtAaqsrTrEhRnA6LlXCS9BgKalpYJ96XyDGscw_4bHJeUm7_KgXv5Zyoi5_eTPuSctjrtqL7dnn8UfcsaFl-1vO8mOLmatLfk1gpuGjtygySVtvQJ4bVzNVzCBD2u29c6WhKKGNvyyjUNnkuzaoWyuJddy5ELPA_DXHhF8Yp3TAc" />
            </div>
          )}
          <span className={`text-[10px] font-medium ${isActive('/profile') ? 'font-semibold' : ''}`}>我的</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
