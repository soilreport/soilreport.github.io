import React from 'react'
import PlantSelector from '../components/PlantSelector.jsx'
import { usePlantStore } from '../store/plantStore.js'
import { usePlantData } from '../hooks/usePlants.js'
import { TimeSeriesChart, BarSummaryChart } from '../components/Charts.jsx'

export default function DashboardPage() {
    const plantId = usePlantStore((s) => s.selectedPlantId)
    const { data = [], isLoading } = usePlantData(plantId)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Dashboard</h2>
                <PlantSelector />
            </div>
            {isLoading ? (
                <div>Loading data...</div>
            ) : (
                <>
                    <section className="bg-white p-4 rounded shadow">
                        <h3 className="font-medium mb-2">Time Series</h3>
                        <TimeSeriesChart data={data} />
                    </section>
                    <section className="bg-white p-4 rounded shadow">
                        <h3 className="font-medium mb-2">Daily Averages</h3>
                        <BarSummaryChart data={data} />
                    </section>
                </>
            )}
        </div>
    )
}


