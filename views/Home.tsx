
import React, { useEffect, useState } from 'react';
import { Pet } from '../types';
import { api } from '../src/services/api';

interface HomeProps {
  onSelectPet: (pet: Pet) => void;
}

const Home: React.FC<HomeProps> = ({ onSelectPet }) => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const data = await api.getPets();
        setPets(data);
      } catch (error) {
        console.error('Failed to fetch pets', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPets();
  }, []);

  const filteredPets = filter === 'All'
    ? pets
    : pets.filter(p => {
      if (filter === 'Dogs') return p.breed.toLowerCase().includes('dog') || p.breed.toLowerCase().includes('retriever') || p.breed.toLowerCase().includes('labrador') || p.breed.toLowerCase().includes('bulldog');
      if (filter === 'Cats') return p.breed.toLowerCase().includes('cat') || p.breed.toLowerCase().includes('calico');
      return true;
    });

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-[#867365] dark:text-gray-400 text-sm font-medium">Good morning!</span>
            <h1 className="text-2xl font-bold tracking-tight">Find a friend</h1>
          </div>
          <div className="flex items-center gap-1 bg-white dark:bg-[#3a3530] px-3 py-1.5 rounded-full shadow-sm border border-[#f0eeeb] dark:border-gray-700">
            <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
            <span className="text-sm font-semibold">San Francisco</span>
            <span className="material-symbols-outlined text-[#867365] text-[18px]">expand_more</span>
          </div>
        </div>
        <div className="relative flex items-center group">
          <div className="absolute left-4 text-[#867365] group-focus-within:text-primary">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input
            className="w-full h-14 pl-12 pr-4 bg-white dark:bg-[#3a3530] border-none rounded-xl shadow-sm focus:ring-2 focus:ring-primary/40 text-base placeholder:text-[#867365]/60 transition-all"
            placeholder="Search for breeds, ages, or traits..."
            type="text"
          />
          <div className="absolute right-3 bg-primary/20 p-2 rounded-lg text-primary">
            <span className="material-symbols-outlined text-[20px]">tune</span>
          </div>
        </div>
      </header>

      <section className="mt-4 px-4 overflow-x-auto no-scrollbar">
        <div className="flex gap-4">
          {[
            { icon: 'pets', label: 'All' },
            { icon: 'potted_plant', label: 'Cats' },
            { icon: 'cruelty_free', label: 'Dogs' },
            { icon: 'nest_multi_room', label: 'Birds' },
            { icon: 'nutrition', label: 'Small' }
          ].map((cat, i) => (
            <div
              key={i}
              onClick={() => setFilter(cat.label)}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-all ${filter === cat.label ? 'bg-primary text-white shadow-primary/20' : 'bg-white dark:bg-[#3a3530] text-[#867365] dark:text-gray-300 border border-[#f0eeeb] dark:border-gray-700'}`}>
                <span className="material-symbols-outlined text-[32px]">{cat.icon}</span>
              </div>
              <span className={`text-xs font-bold ${filter === cat.label ? 'text-primary' : 'text-[#867365]'}`}>{cat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 px-4 flex flex-col gap-6">
        <div className="flex justify-between items-end">
          <h2 className="text-xl font-bold">Pets Near You</h2>
          <button className="text-primary text-sm font-bold">See all</button>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredPets.map((pet) => (
              <div
                key={pet.id}
                onClick={() => onSelectPet(pet)}
                className="flex flex-col gap-3 group cursor-pointer"
              >
                <div
                  className="relative aspect-[3/4] bg-center bg-cover rounded-2xl overflow-hidden shadow-sm transition-transform group-hover:scale-[0.98]"
                  style={{ backgroundImage: `url("${pet.image}")` }}
                >
                  <div className="absolute top-3 right-3 bg-white/40 backdrop-blur-md p-1.5 rounded-full text-white cursor-pointer hover:text-red-500 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      api.toggleFavorite(pet.id);
                    }}
                  >
                    <span className="material-symbols-outlined text-[20px]">favorite</span>
                  </div>
                  {pet.tags && pet.tags.length > 0 && (
                    <div className={`absolute bottom-3 left-3 backdrop-blur-sm px-2 py-1 rounded-lg ${pet.tags[0] === 'New Arrival' ? 'bg-sky/90' : 'bg-sage/90'}`}>
                      <span className="text-[10px] font-bold text-white uppercase tracking-wider">{pet.tags[0]}</span>
                    </div>
                  )}
                </div>
                <div className="px-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-[#171412] dark:text-white leading-tight">{pet.name}</h3>
                    <span className="material-symbols-outlined text-sage text-[18px]">verified</span>
                  </div>
                  <p className="text-[#867365] dark:text-gray-400 text-xs font-medium mt-0.5">{pet.age} • {pet.gender} • {pet.distance}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;

