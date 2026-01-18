import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_CHATS } from '../constants';

const Messages: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-2 pb-24">
      <header className="sticky top-0 z-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">消息</h2>
          <div className="flex gap-2">
            <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-transform active:scale-95">
              <span className="material-symbols-outlined">edit_square</span>
            </button>
          </div>
        </div>
        <div className="relative w-full group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
          </div>
          <input
            className="block w-full p-3.5 pl-12 text-sm text-slate-900 dark:text-white bg-white dark:bg-surface-dark border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 transition-all"
            placeholder="搜索聊天记录..."
            type="text"
          />
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-2 px-4 mt-2">
        {/* System Notification */}
        <button className="flex items-center gap-4 p-4 bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 active:scale-[0.98] transition-all group mb-2">
          <div className="relative w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
            <span className="material-symbols-outlined text-[24px] font-variation-settings-'FILL'-1">notifications</span>
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white dark:border-surface-dark rounded-full"></span>
          </div>
          <div className="flex-1 text-left">
            <div className="flex justify-between items-center mb-0.5">
              <h3 className="font-bold text-slate-900 dark:text-white">系统通知</h3>
              <span className="text-[10px] text-slate-400">12:30 PM</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1 group-hover:text-slate-600 dark:group-hover:text-slate-300">
              “Calculus 101 Guide”及其他1件商品的价格下调通知...
            </p>
          </div>
        </button>

        <div className="flex items-center justify-between mt-2 mb-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">活跃聊天</span>
          <button className="text-xs font-semibold text-primary">全部标记已读</button>
        </div>

        <div className="flex flex-col gap-3">
          {MOCK_CHATS.map((chat) => (
            <div
              key={chat.id}
              onClick={() => navigate(`/messages/${chat.id}`)}
              className="flex items-center gap-3 p-3 bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary/30 transition-all active:scale-[0.99]"
            >
              <div className="relative">
                <img
                  alt={chat.participants[1].name}
                  className="w-12 h-12 rounded-full object-cover bg-slate-100"
                  src={chat.participants[1].avatar}
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full"></span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-slate-900 dark:text-white truncate">{chat.participants[1].name}</h4>
                  <span className={`text-[11px] font-medium whitespace-nowrap ml-2 ${chat.unreadCount > 0 ? 'text-primary font-bold' : 'text-slate-400'}`}>
                    {chat.lastMessage.timestamp}
                  </span>
                </div>
                <p className={`text-sm truncate font-medium ${chat.unreadCount > 0 ? 'text-slate-800 dark:text-slate-200' : 'text-slate-500 dark:text-slate-400'}`}>
                  {chat.lastMessage.text}
                </p>
              </div>
              {chat.item && (
                <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-100 dark:border-slate-700">
                  <img alt={chat.item.title} className="w-full h-full object-cover" src={chat.item.images[0]} />
                  {chat.unreadCount > 0 && <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-primary rounded-full border border-white"></span>}
                </div>
              )}
            </div>
          ))}

          {/* Additional Mock Chats for UI fullness */}
           <div className="flex items-center gap-3 p-3 bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary/30 transition-all active:scale-[0.99]">
            <div className="relative">
              <img alt="User" className="w-12 h-12 rounded-full object-cover bg-slate-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_BnP-RjA9AE-XnkbHc31hTQA0br12rDyCEdZnHZEYhn-g8vtusR-2fbk6YhvqBD1zzpbYn_LFr5d2_feHbUk6D5_MpoiITL5f9ybnv4ziVsYdEN2yYYCXpsId4Gjk1KMU64dthvfRIUnwPlo-p0WHvk-OEo3mk0cS2teQO4QBfBM_wbCcSPJ84sdlSuAalYHhQkEHkRrDDhIKElKARk-PgSy4PonUi4wKfW15gJaICRh3hWYexE23eh2dOG6RWeZbkR5Cl6v-CDA" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <h4 className="font-bold text-slate-900 dark:text-white truncate">Sarah Jenkins</h4>
                <span className="text-[11px] text-slate-400 font-medium whitespace-nowrap ml-2">昨天</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 truncate">交易很顺利，谢谢！</p>
            </div>
            <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-100 dark:border-slate-700">
              <img alt="Item" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAvQF4zs6hCQax5jVozJZEWuNMviGl7SuyUQtasmhcX3NyJcCPp-XWIqUgcdOOm62QBVwpeazm-2cYHrv8hjnG2XhfwKYJfZACge4B8FzzrLoqZKjk4zTZ6sPsrM5zWzt5AJUuHWxRBohfGdvaclqV42QPHQQEnYewOMtoEh_s9FGxuGW1_Mgurw9ZcJHullxYmqLHb6XdCGYfZgQxHGypGqxK_Xv1ltD7w9iSRaPSzfAvZwsj-N3s54pCZ4J3ker9Or7IO1U2cyM" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Messages;
