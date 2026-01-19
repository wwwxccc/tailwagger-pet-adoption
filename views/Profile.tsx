
import React from 'react';
import { IMAGES } from '../constants';
import { Pet } from '../types';
import { api } from '../src/services/api';

interface ProfileProps {
  onSelectPet: (pet: Pet) => void;
}

const Profile: React.FC<ProfileProps> = ({ onSelectPet }) => {
  const [applications, setApplications] = React.useState<{ id: string, status: string, pet: Pet }[]>([]);

  React.useEffect(() => {
    const fetchApps = async () => {
      const data = await api.getApplications();
      setApplications(data);
    };
    fetchApps();
  }, []);

  return (
    <div className="pb-32">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">pets</span>
          <h1 className="text-xl font-bold tracking-tight">TailWagger</h1>
        </div>
        <button className="p-2 rounded-full bg-white dark:bg-[#3d3832] shadow-sm">
          <span className="material-symbols-outlined text-xl text-primary">notifications</span>
        </button>
      </header>

      <div className="px-4 py-8 flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-full border-4 border-primary p-1 bg-white shadow-lg">
            <div className="w-full h-full rounded-full bg-center bg-cover" style={{ backgroundImage: `url("${IMAGES.USER_AVATAR}")` }}></div>
          </div>
          <div className="absolute bottom-1 right-1 bg-sage text-white p-1.5 rounded-full border-2 border-white flex items-center justify-center">
            <span className="material-symbols-outlined text-[16px] font-bold">verified</span>
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#171412] dark:text-white">Alex Johnson</h2>
          <p className="text-[#867365] flex items-center justify-center gap-1 mt-1">
            <span className="material-symbols-outlined text-sm">location_on</span> Brooklyn, NY
          </p>
          <div className="mt-3 inline-flex items-center px-4 py-1 bg-primary/20 text-primary text-[10px] font-bold rounded-full uppercase tracking-widest">
            Verified Adopter
          </div>
        </div>
      </div>

      <div className="px-4 grid grid-cols-3 gap-3 mb-10">
        {[
          { label: 'Favorites', val: '12' },
          { label: 'Active', val: '1' },
          { label: 'Visited', val: '8' }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[#3d3832] p-4 rounded-xl shadow-sm border border-[#e5e0dc] dark:border-gray-700 flex flex-col items-center gap-1">
            <span className="text-2xl font-bold text-primary">{stat.val}</span>
            <span className="text-[10px] uppercase font-bold text-[#867365]">{stat.label}</span>
          </div>
        ))}
      </div>

      <section className="mb-10">
        <div className="px-4 flex justify-between items-end mb-4">
          <h3 className="text-lg font-bold text-[#171412] dark:text-white">我的申请</h3>
          <button className="text-primary text-xs font-bold">查看全部</button>
        </div>
        <div className="px-4 flex flex-col gap-3">
          {applications.length === 0 ? (
            <p className="text-sm text-gray-500">You haven't submitted any applications yet.</p>
          ) : applications.map((app) => (
            <div
              key={app.id}
              onClick={() => onSelectPet(app.pet)}
              className="flex items-center gap-4 bg-white dark:bg-[#3d3832] p-3 rounded-2xl shadow-sm border border-[#e5e0dc] dark:border-gray-700 cursor-pointer active:scale-[0.98] transition-all hover:border-primary/50"
            >
              <div
                className="w-16 h-16 rounded-xl bg-center bg-cover shrink-0"
                style={{ backgroundImage: `url("${app.pet.image}")` }}
              ></div>
              <div className="flex-1">
                <h4 className="font-bold text-base leading-tight text-[#171412] dark:text-white">{app.pet.name}</h4>
                <p className="text-xs text-[#867365] mb-2">Waitlist #{app.id.slice(0, 4)}</p>
                <div className="flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-full ${app.status === 'pending' ? 'bg-amber-400' : 'bg-green-500'}`}></span>
                  <span className={`text-[10px] font-bold uppercase ${app.status === 'pending' ? 'text-amber-600' : 'text-green-600'}`}>{app.status}</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[#867365]">arrow_forward_ios</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 mb-8">
        <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 flex items-center gap-4">
          <div className="bg-primary/20 p-3 rounded-full">
            <span className="material-symbols-outlined text-primary">support_agent</span>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm text-[#171412] dark:text-white">需要帮助？</h4>
            <p className="text-xs text-[#867365]">我们的领养专家 24/7 为您服务</p>
          </div>
          <button className="bg-white dark:bg-[#3d3832] px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm border border-[#e5e0dc] dark:border-gray-700">
            联系我们
          </button>
        </div>
      </section>
    </div>
  );
};

export default Profile;
