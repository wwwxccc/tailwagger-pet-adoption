
import React, { useState } from 'react';

interface SystemMessage {
  id: number;
  type: 'success' | 'info' | 'reminder';
  title: string;
  content: string;
  time: string;
  petName?: string;
  petImage?: string;
  isRead: boolean;
}

const Messages: React.FC = () => {
  const [messages] = useState<SystemMessage[]>([
    {
      id: 1,
      type: 'success',
      title: '申请进度更新',
      content: '恭喜！您对 Luna 的领养申请已通过初审。救助站工作人员将在 24 小时内联系您安排家庭寻访。',
      time: '10:24 AM',
      petName: 'Luna',
      petImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAW0thzdLlKC-dTvWwoxbq7SykbWHq0f6FWmWYUl9TEyae_kfJYiTwWY_wpMch3BVRK3VnMA3JUeucMauC9PHD0eatxs3iTEXqqcYzq1nLCg0841QJ7fFeDoh07t5wrtrWAcQlXBR1bRR7k9cCgwpFfPtXfsTV4VhYrecxWUhT4bY_7dqTzZeNgqepL2i5_g3vW1bjYJQrCdJiuVJpIu3txlFeu0vJjWjKKFpyO1DX53dzg_4I_NqGwh1a5kiRC30jNmPN-Ix14rj5y',
      isRead: false
    },
    {
      id: 2,
      type: 'reminder',
      title: '待办事项提醒',
      content: '您还有一份关于 Felix 的居住环境问卷尚未完成，这可能会影响您的申请进度。',
      time: '昨天',
      petName: 'Felix',
      petImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdE7JovR5mipchzZMPfOesFnV5FrRHMh-ilo3XWt1n4jHik3L6rllFkQJNXckgD-6217DPKLQ5kQwNwi5IkLO9GBWpuvtJWULFetrHXGfYeKOs5M13NpzbMA67S50mvJ2aT-0MtbkLxu-GjQQtK_ov7p7H0cxi-Xp_wt9PAlIl7dRhFGdl0TIc9nXxyAUu-jZjhrGK0103hrKeql__D4f04yA7mCvIMijDwNA1QD-5OF4nlvcGAh3hruqsLF59DTYS0T6YTBzCzb3Z',
      isRead: true
    },
    {
      id: 3,
      type: 'info',
      title: '救助站公告',
      content: 'Sunny Paws Rescue 本周末将举行“温暖冬日”线下领养日活动，欢迎所有已注册用户参加。',
      time: '3天前',
      isRead: true
    }
  ]);

  const getTypeStyles = (type: SystemMessage['type']) => {
    switch (type) {
      case 'success': return { icon: 'check_circle', color: 'text-sage', bg: 'bg-sage/10' };
      case 'reminder': return { icon: 'notifications_active', color: 'text-amber-500', bg: 'bg-amber-500/10' };
      case 'info': return { icon: 'info', color: 'text-sky', bg: 'bg-sky/10' };
    }
  };

  return (
    <div className="pb-32 animate-in fade-in duration-500">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-black/5">
        <h1 className="text-xl font-bold tracking-tight">系统消息</h1>
        <button className="text-primary text-xs font-bold">全部已读</button>
      </header>
      
      <div className="flex flex-col gap-1">
        {messages.map((msg) => {
          const styles = getTypeStyles(msg.type);
          return (
            <div 
              key={msg.id} 
              className={`px-4 py-5 flex gap-4 transition-colors relative ${!msg.isRead ? 'bg-primary/5' : 'bg-transparent border-b border-black/5'}`}
            >
              {!msg.isRead && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>}
              
              <div className="shrink-0">
                <div className={`w-12 h-12 rounded-2xl ${styles.bg} flex items-center justify-center`}>
                  <span className={`material-symbols-outlined ${styles.color} text-2xl`}>{styles.icon}</span>
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className={`font-bold text-sm ${!msg.isRead ? 'text-neutral-900 dark:text-white' : 'text-neutral-600 dark:text-neutral-400'}`}>
                    {msg.title}
                  </h3>
                  <span className="text-[10px] text-neutral-400 font-medium">{msg.time}</span>
                </div>
                
                <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400 mb-3">
                  {msg.content}
                </p>

                {msg.petName && (
                  <div className="flex items-center gap-2 bg-white dark:bg-neutral-800 p-2 rounded-xl border border-black/5 w-fit">
                    <div className="w-6 h-6 rounded-md bg-center bg-cover" style={{ backgroundImage: `url("${msg.petImage}")` }}></div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400">关于: {msg.petName}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="px-4 py-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-full">
          <span className="material-symbols-outlined text-sm text-neutral-400">history</span>
          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">仅保留最近 30 天的消息</p>
        </div>
      </div>
    </div>
  );
};

export default Messages;
