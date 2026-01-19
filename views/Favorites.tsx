
import React, { useEffect, useState } from 'react';
import { Pet } from '../types';
import { api } from '../src/services/api';

interface FavoritesProps {
  onSelectPet: (pet: Pet) => void;
}

const Favorites: React.FC<FavoritesProps> = ({ onSelectPet }) => {
  const [favorites, setFavorites] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const data = await api.getFavorites();
        setFavorites(data);
      } catch (error) {
        console.error('Failed to fetch favorites', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  return (
    <div className="pb-32">
      <header className="sticky top-0 z-10 bg-background-light/80 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold tracking-tight">My Favorites</h1>
          <button className="p-2 rounded-full hover:bg-black/5 transition-colors"><span className="material-symbols-outlined text-2xl">more_horiz</span></button>
        </div>
        <div className="flex h-11 items-center justify-center rounded-xl bg-black/5 p-1 mb-2">
          <button className="flex-1 bg-white shadow-sm h-full rounded-lg text-sm font-bold text-primary">Available ({favorites.filter(p => p.status === 'Available').length})</button>
          <button className="flex-1 h-full rounded-lg text-sm font-semibold text-[#807D73]">Adopted ({favorites.filter(p => p.status === 'Adopted').length})</button>
        </div>
      </header>
      <main className="px-4 py-4">
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p>No favorites yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {favorites.map((pet) => (
              <div key={pet.id} onClick={() => onSelectPet(pet)} className="bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer">
                <div className="aspect-[4/5] w-full bg-cover bg-center relative" style={{ backgroundImage: `url("${pet.image}")` }}>
                  <div className="absolute top-2 right-2">
                    <button
                      className="bg-white/90 p-1.5 rounded-full shadow-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        api.toggleFavorite(pet.id).then(() => {
                          // Optimistic update or refetch
                          setFavorites(prev => prev.filter(p => p.id !== pet.id));
                        });
                      }}
                    >
                      <span className="material-symbols-outlined text-primary fill-1 text-xl">favorite</span>
                    </button>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-base">{pet.name}</h3>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-xs text-[#807D73]">{pet.age} • {pet.gender}</span>
                    <span className="px-2 py-0.5 bg-sage/20 text-sage text-[10px] font-bold rounded-full uppercase tracking-wider">Active</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;

