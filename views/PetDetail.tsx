
import React, { useEffect, useState } from 'react';
import { Pet } from '../types';
import { IMAGES } from '../constants';
import { GoogleGenAI } from "@google/genai";

interface PetDetailProps {
  pet: Pet;
  onBack: () => void;
  onAdopt: () => void;
}

const PetDetail: React.FC<PetDetailProps> = ({ pet, onBack, onAdopt }) => {
  const [mapLink, setMapLink] = useState<string | null>(null);
  const [address, setAddress] = useState<string>("San Francisco, CA");
  const [loadingMap, setLoadingMap] = useState(false);

  useEffect(() => {
    const fetchLocation = async () => {
      setLoadingMap(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Find the official location and Google Maps link for 'Sunny Paws Rescue' in San Francisco. Provide the full address.",
          config: {
            tools: [{ googleMaps: {} }],
          },
        });

        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (chunks && chunks.length > 0) {
          const mapChunk = chunks.find((c: any) => c.maps?.uri);
          if (mapChunk) {
            setMapLink(mapChunk.maps.uri);
          }
        }
        
        if (response.text) {
          const addrMatch = response.text.match(/at\s+([^,.\n]+,[^,.\n]+)/i);
          if (addrMatch) setAddress(addrMatch[1]);
        }
      } catch (error) {
        console.error("Failed to fetch location grounding:", error);
      } finally {
        setLoadingMap(false);
      }
    };

    fetchLocation();
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-36">
      <div className="fixed top-0 left-0 right-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto">
          <button 
            onClick={onBack}
            className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-neutral-800 shadow-sm active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <h2 className="text-lg font-bold tracking-tight">宠物详情</h2>
          <button className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-neutral-800 shadow-sm">
            <span className="material-symbols-outlined text-2xl">more_vert</span>
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto pt-20">
        <div className="px-4 relative group">
          <div 
            className="w-full aspect-[4/5] bg-center bg-cover rounded-3xl shadow-md transition-transform duration-500 group-hover:scale-[1.01]"
            style={{ backgroundImage: `url("${pet.image}")` }}
          />
          <div className="absolute top-4 right-8 flex flex-col gap-3">
            <button className="flex size-11 items-center justify-center rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm shadow-lg text-neutral-800 dark:text-white active:scale-90 transition-transform">
              <span className="material-symbols-outlined text-2xl">share</span>
            </button>
            <button className="flex size-11 items-center justify-center rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm shadow-lg text-red-500 active:scale-90 transition-transform">
              <span className="material-symbols-outlined text-2xl fill-1">favorite</span>
            </button>
          </div>
        </div>

        <div className="px-4 pt-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-[#171412] dark:text-white">{pet.name}</h1>
              <p className="text-lg text-neutral-500 dark:text-neutral-400 font-medium">{pet.breed} • {pet.age}</p>
            </div>
            <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-primary/20">
              <span className="material-symbols-outlined text-[16px]">location_on</span>
              {pet.distance} 距离
            </div>
          </div>
        </div>

        <div className="flex gap-2 p-4 flex-wrap">
          <div className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-primary/20 dark:bg-primary/10 px-4 border border-primary/20">
            <span className="material-symbols-outlined text-primary text-lg">child_care</span>
            <p className="text-primary text-sm font-semibold">对儿童友好</p>
          </div>
          <div className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 px-4 border border-neutral-200 dark:border-neutral-700">
            <span className="material-symbols-outlined text-neutral-600 dark:text-neutral-400 text-lg">home</span>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm font-semibold">受过室内训练</p>
          </div>
        </div>

        <div className="px-4 pb-6">
          <h3 className="text-lg font-bold mb-3 text-neutral-800 dark:text-white">健康与安全</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: 'vaccines', label: '已接种疫苗', sub: '最新状态' },
              { icon: 'medical_services', label: '已绝育', sub: '是' },
              { icon: 'qr_code_2', label: '芯片植入', sub: '已登记' }
            ].map((item, i) => (
              <div key={i} className="bg-sage/5 dark:bg-sage/10 border border-sage/20 p-3 rounded-2xl flex flex-col items-center text-center">
                <div className="bg-sage text-white p-2 rounded-full mb-2">
                  <span className="material-symbols-outlined text-xl block">{item.icon}</span>
                </div>
                <span className="text-[11px] font-bold uppercase text-sage tracking-wider">{item.label}</span>
                <span className="text-xs font-medium text-neutral-500">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 pb-8">
          <h3 className="text-lg font-bold mb-3 text-neutral-800 dark:text-white">关于我</h3>
          <div className="text-neutral-600 dark:text-neutral-300 leading-relaxed space-y-4 text-sm">
            <p>{pet.description}</p>
          </div>
          
          {/* 内容区新增申请入口 */}
          <div className="mt-6 p-4 bg-primary/5 rounded-2xl border border-primary/20 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-bold">觉得我是你的命中注定？</span>
              <span className="text-xs text-neutral-500">立即开始申请流程</span>
            </div>
            <button 
              onClick={onAdopt}
              className="bg-primary text-white px-4 py-2 rounded-xl font-bold text-sm shadow-md active:scale-95 transition-transform"
            >
              申请领养
            </button>
          </div>
        </div>

        <div className="px-4 pb-12">
          <h3 className="text-lg font-bold mb-4 text-neutral-800 dark:text-white">位置信息</h3>
          <div className="bg-white dark:bg-neutral-800 rounded-3xl overflow-hidden border border-neutral-100 dark:border-neutral-700 shadow-xl shadow-black/5">
            <div className="h-44 w-full bg-sky/10 dark:bg-sky/5 relative overflow-hidden group/map">
              <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#A4C5DA_1px,transparent_1px)] [background-size:20px_20px]"></div>
              
              {loadingMap ? (
                <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
                  <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-xs font-bold text-primary animate-pulse uppercase tracking-widest">查找救助站中...</span>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="relative">
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 flex flex-col items-center">
                      <div className="bg-white dark:bg-neutral-900 px-3 py-1.5 rounded-xl shadow-lg border border-neutral-100 dark:border-neutral-700 text-[10px] font-extrabold whitespace-nowrap mb-2 animate-bounce">
                        Sunny Paws Rescue
                      </div>
                      <div className="size-8 bg-primary rounded-full border-4 border-white shadow-xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-lg">pets</span>
                      </div>
                      <div className="w-4 h-4 bg-primary/40 rounded-full blur-sm -mt-1 scale-x-150"></div>
                    </div>
                  </div>
                </div>
              )}
              
              {mapLink && (
                <a 
                  href={mapLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 bg-white dark:bg-neutral-900 px-3 py-2 rounded-xl shadow-lg border border-neutral-100 dark:border-neutral-700 flex items-center gap-2 hover:bg-primary hover:text-white transition-all active:scale-95"
                >
                  <span className="material-symbols-outlined text-lg">map</span>
                  <span className="text-[11px] font-bold uppercase">在地图中打开</span>
                </a>
              )}
            </div>
            <div className="p-5 flex items-center gap-4">
              <div 
                className="size-12 rounded-2xl bg-cover bg-center border border-neutral-100 shrink-0" 
                style={{ backgroundImage: `url("${IMAGES.SHELTER_AVATAR}")` }}
              />
              <div className="flex-1">
                <h4 className="font-bold text-base">Sunny Paws Rescue</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">{address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 固定底部申请栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl border-t border-neutral-100 dark:border-neutral-800 z-[60]">
        <div className="max-w-md mx-auto p-4 pt-4 pb-8 flex gap-3 items-center">
          <button className="flex size-14 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 flex-shrink-0 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-2xl">chat_bubble</span>
          </button>
          <button 
            onClick={onAdopt}
            className="flex-1 bg-gradient-to-r from-primary to-[#f8b600] text-white h-14 rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            申请领养
            <span className="material-symbols-outlined">pets</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PetDetail;
