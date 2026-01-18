import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_ITEMS } from '../constants';

const ItemDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = MOCK_ITEMS.find((i) => i.id === id) || MOCK_ITEMS[3]; // Fallback to the specific detailed item

  if (!item) return <div>Item not found</div>;

  return (
    <div className="relative flex flex-col min-h-screen w-full overflow-hidden pb-[100px] bg-background-light dark:bg-background-dark">
      {/* Hero Image & Header */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between p-4 pt-6 lg:pt-4 bg-gradient-to-b from-black/40 to-transparent pointer-events-none">
        <div className="pointer-events-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-sm hover:bg-white/30 transition-all"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        </div>
        <div className="flex items-center gap-3 pointer-events-auto">
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-sm hover:bg-white/30 transition-all group">
            <span className="material-symbols-outlined group-active:text-red-400 group-active:fill-1 transition-colors">favorite</span>
          </button>
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-sm hover:bg-white/30 transition-all">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </div>

      <div className="relative w-full aspect-[4/5] md:aspect-video bg-gray-200 group">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: `url('${item.images[0]}')` }}
        ></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          <div className="w-8 h-1.5 bg-primary rounded-full shadow-sm transition-all"></div>
          <div className="w-1.5 h-1.5 bg-white/70 rounded-full backdrop-blur-sm shadow-sm"></div>
          <div className="w-1.5 h-1.5 bg-white/70 rounded-full backdrop-blur-sm shadow-sm"></div>
        </div>
      </div>

      {/* Content Sheet */}
      <div className="relative z-10 -mt-6 rounded-t-[2rem] bg-background-light dark:bg-background-dark min-h-[500px] flex flex-col gap-5 px-5 pt-8 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <h1 className="text-[#111716] dark:text-white text-3xl font-extrabold tracking-tight">¥{item.price.toFixed(2)}</h1>
            <span className="px-2.5 py-0.5 rounded-md bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-wider">闲置中</span>
          </div>
          <h2 className="text-[#111716] dark:text-gray-100 text-xl font-bold leading-tight">{item.title}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-[16px]">schedule</span> {item.postedTime}发布
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <div className="flex h-8 items-center justify-center gap-x-1.5 rounded-xl bg-orange-100 dark:bg-orange-900/40 pl-3 pr-3 border border-orange-200 dark:border-orange-800">
            <span className="material-symbols-outlined text-orange-600 dark:text-orange-400 text-[16px]">sell</span>
            <p className="text-orange-700 dark:text-orange-300 text-xs font-bold uppercase">二手</p>
          </div>
          <div className="flex h-8 items-center justify-center gap-x-2 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-700 pl-3 pr-3 shadow-sm">
            <p className="text-[#111716] dark:text-gray-200 text-sm font-medium">物理系</p>
          </div>
          <div className="flex h-8 items-center justify-center gap-x-2 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-700 pl-3 pr-3 shadow-sm">
            <p className="text-[#111716] dark:text-gray-200 text-sm font-medium">原包装在</p>
          </div>
        </div>

        <div className="w-full h-px bg-gray-200 dark:bg-gray-800 my-1"></div>

        {/* Seller Info */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-4 shadow-soft flex items-center justify-between border border-gray-50 dark:border-gray-800">
          <div className="flex items-center gap-3.5">
            <div className="relative shrink-0">
              <div
                className="w-14 h-14 rounded-full bg-gray-300 bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm"
                style={{ backgroundImage: `url('${item.seller.avatar}')` }}
              ></div>
              {item.seller.verified && (
                <div className="absolute -bottom-1 -right-1 bg-primary text-[#111716] text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-white dark:border-surface-dark flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[10px]">verified</span>
                  已认证
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <h3 className="font-bold text-base text-[#111716] dark:text-white">{item.seller.name}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{item.seller.department || '学生'}</p>
              {item.seller.rating && (
                <div className="flex items-center gap-1 mt-1">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[14px] fill-current">star</span>
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold">({item.seller.reviewCount})</span>
                </div>
              )}
            </div>
          </div>
          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-50 dark:bg-gray-700 text-gray-400 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-bold text-[#111716] dark:text-white">详情描述</h3>
          <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl border border-gray-50 dark:border-gray-800 text-gray-600 dark:text-gray-300 text-[15px] leading-relaxed shadow-sm">
            <p>{item.description}</p>
            <br />
            <p>可以在主图书馆或学生活动中心咖啡店见面。不议价。</p>
          </div>
        </div>

        {/* Map Location */}
        <div className="flex flex-col gap-3 pb-8">
          <h3 className="text-lg font-bold text-[#111716] dark:text-white">交易地点</h3>
          <div className="w-full h-36 bg-gray-200 rounded-2xl overflow-hidden relative shadow-inner">
            <div
              className="w-full h-full bg-cover bg-center opacity-80"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA2Gay2X784ZkS6i6Pys9JubUhf9KAT0oVwhYAE3Swf7ENreAZWw0EeM_NgvIXpqbo6yCnJg-HRtn73gwlNbXV74bycyxNwP85iVSApPOQjSID_m_T8ZtyjPbSqoW9E5Ti0eaJJuCsfqTNCqkdn0CYHY_vGrQZOsQcPZZSFybiAhlAOL1ksGm8yA7tq9tJ9JgWPHFgzxVTRsndhMxR3Os_iFj4E3ew4z7PpbvDXyCrvo250YiUj61aVf7BStlRJ17TCpfMk4nmGLLE')" }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-white/95 dark:bg-[#1f242e]/90 backdrop-blur-md px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-lg border border-white/20">
                <div className="bg-primary/20 p-1.5 rounded-full">
                  <span className="material-symbols-outlined text-primary text-sm font-bold">location_on</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#111716] dark:text-white">{item.location}</span>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">北校区，4号楼</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-6"></div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-surface-light dark:bg-surface-dark border-t border-gray-100 dark:border-gray-800 p-4 pb-8 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] backdrop-blur-xl bg-opacity-95 dark:bg-opacity-95">
        <div className="flex gap-4 items-center max-w-lg mx-auto w-full">
          <button className="flex flex-col items-center justify-center gap-1 min-w-[70px] text-gray-500 dark:text-gray-400 hover:text-primary transition-colors group">
            <div className="relative">
              <span className="material-symbols-outlined text-[26px] group-hover:scale-110 transition-transform">chat_bubble</span>
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-surface-dark"></div>
            </div>
            <span className="text-[10px] font-bold tracking-wide">聊一聊</span>
          </button>
          <button
            onClick={() => navigate(`/transaction/${item.id}`)}
            className="flex-1 bg-primary hover:bg-[#1fdebb] text-[#111716] rounded-xl h-14 flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] shadow-[0_4px_14px_rgba(36,224,193,0.4)] cursor-pointer select-none"
          >
            <span className="material-symbols-outlined text-[24px]">qr_code_scanner</span>
            <span className="font-bold text-lg tracking-tight">发起交易</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
