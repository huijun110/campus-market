import React from 'react';
import { useNavigate } from 'react-router-dom';

const TransactionQR: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#11211e]/60 backdrop-blur-sm transition-all duration-300">
      <div className="relative w-full max-w-[340px] flex flex-col bg-white dark:bg-surface-dark rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50"></div>

        {/* Header */}
        <div className="pt-8 px-6 pb-2 text-center">
          <h2 className="text-[#111716] dark:text-white text-xl font-bold tracking-tight">交易二维码</h2>
        </div>

        {/* Item Pill */}
        <div className="px-6 py-2">
          <div className="flex items-center gap-3 p-2 bg-[#f6f8f8] dark:bg-black/20 rounded-2xl border border-gray-100 dark:border-gray-700">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gray-200 shadow-inner">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCMXkF7kzFx1A2sisBUWzH4SKjoeoE_r6JuEo5VMI7d2w5vhqCvzEsZpZhe0sWznp1z9QSP6l9CybgZboGHH0Pno_OJFD3CsvDUoz0ARvQdZjbFlmCdMLjtMK0OMhQ2V8MtFcPxZafaPZCfOPYSbhdyOIUa2YiuvvWVKphUxj6QV1uo41CM41mY_80H2TnX25Q-Ngcvh1F9qFTKl1E1bPXqNes_Ez_zrT8iPcZP9pnEDDS9UF6RaSoG1_V_K259jcdaqDzrkZaNOPY')" }}
              ></div>
            </div>
            <div className="flex flex-col text-left overflow-hidden">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest leading-none mb-1">Selling</span>
              <span className="text-[#111716] dark:text-gray-200 text-sm font-bold truncate leading-tight">Calculus 101 Guide</span>
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="p-6 flex justify-center items-center">
          <div className="relative group">
             {/* Decor corners */}
            <div className="absolute top-[-8px] left-[-8px] w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg group-hover:top-[-10px] group-hover:left-[-10px] transition-all duration-500"></div>
            <div className="absolute top-[-8px] right-[-8px] w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg group-hover:top-[-10px] group-hover:right-[-10px] transition-all duration-500"></div>
            <div className="absolute bottom-[-8px] left-[-8px] w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg group-hover:bottom-[-10px] group-hover:left-[-10px] transition-all duration-500"></div>
            <div className="absolute bottom-[-8px] right-[-8px] w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg group-hover:bottom-[-10px] group-hover:right-[-10px] transition-all duration-500"></div>

            <div className="bg-white p-2 rounded-xl">
              <img
                alt="Transaction QR Code"
                className="w-48 h-48 object-contain mix-blend-multiply"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4UuAVkV9RExiJYqoRvvTbhBVNwqpqzIwM3_tG-ExXRJuMYIrVnTafFA9Tt98RgbSLdm1OpoSh0cptMlSl-nX78B28yb_98C-4SBNwfihPd_oJHj-acmbhpvqZJz1b5yqMzt2t7NZKytKZe7LOygVZTN8PEemD2kr8AffOV_7Zd-g3s1r2ZDoyYutcLIvhwB89-HcQaaULDHuhodoHKMaXV8HfrhTOHmbtSy2SfNQACZQlcZLhKOhoRIBZBBCSHaQ6t-Hp_-DW-w0"
              />
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="px-6 flex flex-col items-center gap-1">
          <p className="text-[#648781] dark:text-gray-400 text-sm font-medium text-center">请出示二维码给买家扫描</p>
          <div className="mt-4 flex items-center justify-center gap-2 py-1 px-3 bg-primary/10 rounded-full">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            <span className="text-[#111716] dark:text-white text-xs font-bold">等待买家扫码...</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 border-t border-gray-100 dark:border-gray-800">
          <button
            onClick={() => navigate(-1)}
            className="w-full h-14 flex items-center justify-center gap-2 text-gray-500 hover:text-[#111716] dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-colors active:bg-gray-100 font-medium text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
            取消
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionQR;
