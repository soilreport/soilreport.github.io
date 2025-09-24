import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const usePlantStore = create(
    persist(
        (set) => ({
            selectedPlantId: '1',
            setSelectedPlantId: (id) => set({ selectedPlantId: id }),
        }),
        {
            name: 'plant-storage',
        }
    )
)


