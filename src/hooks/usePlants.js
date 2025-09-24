import { useQuery } from '@tanstack/react-query'
import { fetchPlants, fetchPlantData } from '../services/plantService.js'

export function usePlants() {
    return useQuery({
        queryKey: ['plants'],
        queryFn: fetchPlants,
    })
}

export function usePlantData(plantId) {
    return useQuery({
        queryKey: ['plant-data', plantId],
        queryFn: () => fetchPlantData(plantId),
        enabled: Boolean(plantId),
    })
}


