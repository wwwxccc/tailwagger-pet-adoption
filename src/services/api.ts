
import { supabase } from '../lib/supabase';
import { Pet, ApplicationData } from '../../types';

export const api = {
    // Fetch all pets
    getPets: async (): Promise<Pet[]> => {
        const { data, error } = await supabase
            .from('pets')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching pets:', error);
            return [];
        }
        return data as Pet[];
    },

    // Fetch pet by ID
    getPet: async (id: string): Promise<Pet | null> => {
        const { data, error } = await supabase
            .from('pets')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching pet:', error);
            return null;
        }
        return data as Pet;
    },

    // Submit application
    submitApplication: async (petId: string, applicationData: ApplicationData): Promise<boolean> => {
        const { error } = await supabase
            .from('applications')
            .insert({
                pet_id: petId,
                full_name: applicationData.fullName,
                phone: applicationData.phone,
                living_situation: applicationData.livingSituation,
                ownership: applicationData.ownership,
                hours_alone: applicationData.hoursAlone,
                has_other_pets: applicationData.hasOtherPets,
                has_children: applicationData.hasChildren,
                experience: applicationData.experience
            });

        if (error) {
            console.error('Error submitting application:', error);
            return false;
        }
        return true;
    },

    // Get applications for current user (mock if no auth)
    getApplications: async (): Promise<{ id: string, status: string, pet: Pet }[]> => {
        // For demo purposes, we might just query all applications or filter by a test user if we had one.
        // Since we don't have a robust auth UI yet, we will just return a mock or empty if strict.
        // However, to make the Profile view work as requested in the "connected" app:

        // Let's try to fetch applications with pet details
        const { data, error } = await supabase
            .from('applications')
            .select('id, status, pets(*)');

        if (error) {
            console.error('Error fetching applications:', error);
            return [];
        }

        // Map to friendly structure
        return data.map((app: any) => ({
            id: app.id,
            status: app.status,
            pet: app.pets as Pet
        }));
    },

    // Get favorites (requires auth, mocking for now if no auth user)
    getFavorites: async (): Promise<Pet[]> => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return [];

        const { data, error } = await supabase
            .from('favorites')
            .select('pets(*)')
            .eq('user_id', user.id);

        if (error) {
            console.error('Error fetching favorites:', error);
            return [];
        }

        // Flat map to get pet objects
        return data.map((item: any) => item.pets) as Pet[];
    },

    // Toggle favorite
    toggleFavorite: async (petId: string): Promise<boolean> => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            console.warn('User not logged in');
            return false;
        }

        // Check if exists
        const { data } = await supabase
            .from('favorites')
            .select('id')
            .eq('user_id', user.id)
            .eq('pet_id', petId)
            .single();

        if (data) {
            // Remove
            const { error } = await supabase
                .from('favorites')
                .delete()
                .eq('user_id', user.id)
                .eq('pet_id', petId);
            return !error;
        } else {
            // Add
            const { error } = await supabase
                .from('favorites')
                .insert({ user_id: user.id, pet_id: petId });
            return !error;
        }
    }
};
