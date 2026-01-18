import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-white dark:bg-background-dark">
      {/* Background Blobs */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[40%] rounded-full bg-primary/10 blur-[80px] pointer-events-none"></div>
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[30%] rounded-full bg-primary/5 blur-[60px] pointer-events-none"></div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 w-full max-w-md mx-auto z-10">
        <div className="flex flex-col items-center gap-6 mb-10 w-full">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-500 ease-out"></div>
            <div className="relative w-24 h-24 bg-white dark:bg-[#1a2c29] rounded-2xl shadow-soft flex items-center justify-center border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div
                className="w-full h-full bg-center bg-no-repeat bg-cover"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCyB6neDdRR2ZK4WLKfNPmfTW9qDoeZ_dp_3dfQGXFaQLp-xV1g8Sbzq7qTd9d9TWRZBuwYYPPrysfF_8GEQCZIlJzxh0vWQB17A3usH39OOqE91Qq_dzB09gkVbxVIW9jm2BvoeXKgiSUNe3oSPAdO-laFmnZOOF0DssAoT9NSU3OgybMg8Q4m1BcbVpX1wCbDylzVNXt1F_KbPnz9rVRTt-g_FNr8xT3xMJusarCONsDsKwD0e2G8Cyd-WWvaAWfJxfbMEKDfab0')" }}
              ></div>
            </div>
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#111716] dark:text-white leading-tight">校园集市</h2>
            <p className="text-gray-500 dark:text-gray-400 text-base font-medium">在校生专属二手交易平台</p>
          </div>
        </div>

        <div className="w-full space-y-5">
          <div className="space-y-2 group">
            <label className="text-sm font-semibold text-[#111716] dark:text-gray-300 ml-1" htmlFor="email">校园邮箱或手机号</label>
            <div className="relative flex items-center">
              <input
                id="email"
                type="email"
                placeholder="student@university.edu"
                className="peer flex w-full h-14 rounded-xl border border-[#dce5e3] dark:border-gray-700 bg-white dark:bg-[#1a2c29] px-4 pl-12 text-base text-[#111716] dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-4 focus:ring-primary/20 focus:outline-none transition-all duration-200"
              />
              <span className="material-symbols-outlined absolute left-4 text-gray-400 peer-focus:text-primary transition-colors">mail</span>
            </div>
          </div>
          <div className="space-y-2 group">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-semibold text-[#111716] dark:text-gray-300" htmlFor="password">密码</label>
            </div>
            <div className="relative flex items-center">
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="peer flex w-full h-14 rounded-xl border border-[#dce5e3] dark:border-gray-700 bg-white dark:bg-[#1a2c29] px-4 pl-12 pr-12 text-base text-[#111716] dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-4 focus:ring-primary/20 focus:outline-none transition-all duration-200"
              />
              <span className="material-symbols-outlined absolute left-4 text-gray-400 peer-focus:text-primary transition-colors">lock</span>
              <button className="absolute right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">visibility</span>
              </button>
            </div>
            <div className="flex justify-end pt-1">
              <a href="#" className="text-sm font-semibold text-gray-500 hover:text-primary transition-colors duration-200">忘记密码？</a>
            </div>
          </div>
          <div className="pt-4 space-y-4">
            <button
              onClick={() => navigate('/')}
              className="w-full h-14 bg-primary hover:bg-primary/90 text-[#11211e] font-bold text-lg rounded-xl shadow-lg shadow-primary/20 transform active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
            >
              登录
              <span className="material-symbols-outlined text-[20px] font-bold">login</span>
            </button>
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
              <span className="flex-shrink-0 mx-4 text-gray-400 text-xs uppercase tracking-wider font-semibold">新用户？</span>
              <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
            </div>
            <button
               onClick={() => navigate('/register')}
               className="w-full h-14 bg-transparent border-2 border-[#dce5e3] dark:border-gray-700 hover:border-primary hover:text-primary text-gray-600 dark:text-gray-300 font-bold text-lg rounded-xl transform active:scale-[0.98] transition-all duration-200 flex items-center justify-center"
            >
              创建账号
            </button>
          </div>
        </div>
        <div className="w-full py-6 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600">
            继续即代表您同意我们的 <a href="#" className="underline hover:text-gray-600 dark:hover:text-gray-400">服务条款</a> 和 <a href="#" className="underline hover:text-gray-600 dark:hover:text-gray-400">隐私政策</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
