import React from 'react';
import { useNavigate } from 'react-router-dom';

const ChatDetail: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col h-screen w-full bg-background-light dark:bg-background-dark pb-safe">
      <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-6 pb-2 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <div className="flex flex-col items-center">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Jessica Chen</h2>
            <span className="text-[10px] text-green-500 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"></span>
              在线
            </span>
          </div>
          <button className="flex items-center justify-center w-10 h-10 -mr-2 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">more_horiz</span>
          </button>
        </div>
      </header>

      {/* Item Context */}
      <div className="sticky top-[73px] z-30 bg-white dark:bg-surface-dark border-b border-slate-100 dark:border-slate-800 px-4 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-100 dark:border-slate-700">
            <img alt="Calculus Book" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9m7IqQyRYZBy2GaOl0YiZIcgudJgrfNzUICW8MbUqkqVg81aBTbT1IA0TdMIabgk6d9T9Heqi9l--0AhrNpDczIBXkyrWhT1Ah4EXyWrfsRLU7YhVz84nTVyyQUWvLrlV4LeKA2WHw4hvo9pssvMMtOAriZMcngsEMeACYnRq06tl47swK24dX9ed1m4M3tQoJXcjB71MteZNBq3cslJqbv7FAm9IbT3YNU2owTs5he7QJx_QXoV5iYxM7R0ta3ose32w7cztLkc" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm truncate">微积分入门指南</h3>
            <p className="text-primary font-bold text-sm">¥25.00</p>
          </div>
        </div>
      </div>

      <main className="flex-1 flex flex-col gap-4 px-4 py-6 overflow-y-auto">
        <div className="flex justify-center mb-2">
          <span className="text-[10px] font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
            今天 下午 2:30
          </span>
        </div>

        {/* Message User */}
        <div className="flex flex-row-reverse items-end gap-2 group">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 shrink-0">
            <img alt="My Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmeqx-1AW2EUGbb1B7TQ7sZdfJp5C94Pzj1wXdyIjedT0nuKQzONMtMqU4DnE1ZmLEVzZgFxVXoYXrPcMCwDbEbn0ZY4oJUlsVtAaqsrTrEhRnA6LlXCS9BgKalpYJ96XyDGscw_4bHJeUm7_KgXv5Zyoi5_eTPuSctjrtqL7dnn8UfcsaFl-1vO8mOLmatLfk1gpuGjtygySVtvQJ4bVzNVzCBD2u29c6WhKKGNvyyjUNnkuzaoWyuJddy5ELPA_DXHhF8Yp3TAc" />
          </div>
          <div className="flex flex-col items-end gap-1 max-w-[75%]">
            <div className="px-4 py-2.5 bg-primary text-slate-900 rounded-2xl rounded-tr-sm shadow-sm text-sm font-medium">
              <p>请问那本微积分书还在吗？</p>
            </div>
            <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity mr-1">已读 14:31</span>
          </div>
        </div>

        {/* Message Other */}
        <div className="flex items-end gap-2 group">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 shrink-0">
            <img alt="Jessica Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx_KKtVshErQcg2NorkkXY03FC6RghzfB7S_g4Ic6jeEhCSIZbbggYpf_I5mRZ6ioyaWLNiv5Vr48L5u9bpyhgh3XO3QN0Xgo8M3mhkRSce2Vc0SkuYWDWYi9KBqvXnjrVbN3duU5R51JTM6ZoeK0YLYyWvV0PmcLjTsWi9sUfKy_BESk70a0VmxLk46_bgHhy1OKZ2-UVq8ukW9FoAQ5eYqpG21oC-W5llyodYrDyJA2pFfBSd21tPDL2giXl2j-VtLZLZr0yh6o" />
          </div>
          <div className="flex flex-col items-start gap-1 max-w-[75%]">
            <div className="px-4 py-2.5 bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-2xl rounded-tl-sm shadow-sm text-sm">
              <p>在的，要在图书馆见面吗？</p>
            </div>
            <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity ml-1">14:32</span>
          </div>
        </div>

        {/* Message User */}
        <div className="flex flex-row-reverse items-end gap-2 group">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 shrink-0">
            <img alt="My Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmeqx-1AW2EUGbb1B7TQ7sZdfJp5C94Pzj1wXdyIjedT0nuKQzONMtMqU4DnE1ZmLEVzZgFxVXoYXrPcMCwDbEbn0ZY4oJUlsVtAaqsrTrEhRnA6LlXCS9BgKalpYJ96XyDGscw_4bHJeUm7_KgXv5Zyoi5_eTPuSctjrtqL7dnn8UfcsaFl-1vO8mOLmatLfk1gpuGjtygySVtvQJ4bVzNVzCBD2u29c6WhKKGNvyyjUNnkuzaoWyuJddy5ELPA_DXHhF8Yp3TAc" />
          </div>
          <div className="flex flex-col items-end gap-1 max-w-[75%]">
            <div className="px-4 py-2.5 bg-primary text-slate-900 rounded-2xl rounded-tr-sm shadow-sm text-sm font-medium">
              <p>太好了！我现在就过去，大概10分钟到。</p>
            </div>
            <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity mr-1">已送达</span>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 left-0 right-0 z-50 bg-white dark:bg-surface-dark border-t border-slate-100 dark:border-slate-800 p-3 pb-safe">
        <div className="flex items-end gap-2">
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[26px]">add_circle</span>
          </button>
          <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center min-h-[44px] px-4 py-2">
            <input className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 placeholder-slate-400 text-slate-900 dark:text-white" placeholder="发送消息..." type="text" />
          </div>
          <button className="p-2 text-primary hover:text-primary/80 transition-colors">
            <span className="material-symbols-outlined text-[26px] font-variation-settings-'FILL'-1">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatDetail;
