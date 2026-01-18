import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_ITEMS } from '../constants';

const MyListings: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'selling' | 'sold'>('selling');

  // Mock data for sold items since main constants only has selling items
  const SOLD_ITEMS = [
    {
      id: 's1',
      title: 'Sony WH-1000XM4 降噪耳机',
      price: 1200,
      description: '用了半年，音质很好，换新款了所以出。',
      location: '南校区食堂',
      images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAcshgFJZEpnla03_r3zzcRaBMEEllHssRHrjHDwdEH8QlNcplN8-Ibnngm0fE3O3GU8kpWR9fli66PaHoE5DwasZEfa3O6y3LtnT-029gDSRRGkvYCtO59w7xuEvHYpZA61zJygWeNovZum77N_PlPooRKqn8OlMlmHpmQkAwpbnOE0Yl6l7JDii_tVVZLdW3yejaPqNj3RMsHe3awIN_QsMhR6_fkmNt2f9EXFTl0Lf_P4spdz0aH0P6psh8LWfnkED2-Y_KtqE4'],
      status: 'sold',
      views: 342
    },
    {
      id: 's2',
      title: '宜家落地灯',
      price: 45,
      description: '毕业带不走，便宜出了。',
      location: '西区宿舍',
      images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCAvQF4zs6hCQax5jVozJZEWuNMviGl7SuyUQtasmhcX3NyJcCPp-XWIqUgcdOOm62QBVwpeazm-2cYHrv8hjnG2XhfwKYJfZACge4B8FzzrLoqZKjk4zTZ6sPsrM5zWzt5AJUuHWxRBohfGdvaclqV42QPHQQEnYewOMtoEh_s9FGxuGW1_Mgurw9ZcJHullxYmqLHb6XdCGYfZgQxHGypGqxK_Xv1ltD7w9iSRaPSzfAvZwsj-N3s54pCZ4J3ker9Or7IO1U2cyM'],
      status: 'sold',
      views: 128
    }
  ];

  const displayItems = activeTab === 'selling' ? MOCK_ITEMS.slice(0, 3) : SOLD_ITEMS;

  return (
    <div className="flex flex-col gap-4 pb-24">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors -ml-2">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <h2 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">我发布的</h2>
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors -mr-2 text-slate-600 dark:text-slate-400">
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
        <div className="bg-slate-200/50 dark:bg-surface-dark p-1 rounded-xl flex items-center font-medium relative">
          <button 
            onClick={() => setActiveTab('selling')}
            className={`flex-1 py-2 rounded-lg transition-all text-sm font-bold text-center ${
              activeTab === 'selling' 
                ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            在售 ({MOCK_ITEMS.slice(0, 3).length})
          </button>
          <button 
            onClick={() => setActiveTab('sold')}
            className={`flex-1 py-2 rounded-lg transition-all text-sm font-bold text-center ${
              activeTab === 'sold'
                ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            已售/下架
          </button>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col gap-4 px-4 pt-2">
         {displayItems.length === 0 ? (
           <div className="flex flex-col items-center justify-center py-20 text-slate-400">
             <span className="material-symbols-outlined text-[48px] mb-2 opacity-50">inventory_2</span>
             <p className="text-sm font-medium">暂无{activeTab === 'selling' ? '在售' : '已售'}物品</p>
           </div>
         ) : displayItems.map(item => (
            <article key={item.id} className="bg-white dark:bg-surface-dark rounded-2xl p-3 shadow-sm border border-slate-100 dark:border-slate-800/50 flex gap-4 items-start group">
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 relative">
                    <img alt={item.title} className={`w-full h-full object-cover ${activeTab === 'sold' ? 'grayscale opacity-80' : ''}`} src={item.images[0]} />
                    {activeTab === 'sold' && (
                      <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                        <span className="text-white text-xs font-bold px-2 py-0.5 bg-slate-800/80 rounded-md backdrop-blur-sm">已售出</span>
                      </div>
                    )}
                </div>
                <div className="flex-1 flex flex-col h-24 justify-between">
                    <div>
                        <div className="flex justify-between items-start gap-2">
                            <h3 className={`font-bold line-clamp-1 ${activeTab === 'sold' ? 'text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-white'}`}>{item.title}</h3>
                            {activeTab === 'selling' ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary-dark uppercase tracking-wide whitespace-nowrap">出售中</span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 uppercase tracking-wide whitespace-nowrap">已下架</span>
                            )}
                        </div>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-1">{item.description}</p>
                    </div>
                    <div className="flex justify-between items-end">
                        <span className={`text-lg font-extrabold ${activeTab === 'sold' ? 'text-slate-400' : 'text-slate-900 dark:text-white'}`}>¥ {item.price}</span>
                        <div className="flex gap-2">
                          {activeTab === 'sold' ? (
                             <button className="px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px]">refresh</span>
                              重新上架
                            </button>
                          ) : (
                            <button className="px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px]">edit</span>
                                编辑
                            </button>
                          )}
                        </div>
                    </div>
                </div>
            </article>
         ))}
      </main>
    </div>
  );
};

export default MyListings;
