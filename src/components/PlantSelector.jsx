import React, { Fragment } from 'react'
import { Listbox, Transition } from '@headlessui/react'
import { usePlants } from '../hooks/usePlants.js'
import { usePlantStore } from '../store/plantStore.js'

export default function PlantSelector() {
    const { data: plants = [], isLoading } = usePlants()
    const selectedPlantId = usePlantStore((s) => s.selectedPlantId)
    const setSelectedPlantId = usePlantStore((s) => s.setSelectedPlantId)

    if (isLoading) return <div>Loading plants...</div>
    const selected = plants.find((p) => p.id === selectedPlantId) || plants[0]

    return (
        <div className="w-72">
            <Listbox value={selected?.id} onChange={setSelectedPlantId}>
                <div className="relative mt-1">
                    <Listbox.Button className="relative w-full cursor-default rounded-lg bg-white py-2 pl-3 pr-10 text-left shadow-md focus:outline-none focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-white/75 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-300 sm:text-sm">
                        <span className="block truncate">{selected ? selected.name : 'Select plant'}</span>
                    </Listbox.Button>
                    <Transition as={Fragment} leave="transition ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm z-10">
                            {plants.map((plant) => (
                                <Listbox.Option
                                    key={plant.id}
                                    className={({ active }) => `relative cursor-default select-none py-2 pl-10 pr-4 ${active ? 'bg-indigo-100 text-indigo-900' : 'text-gray-900'}`}
                                    value={plant.id}
                                >
                                    {({ selected: isSelected }) => (
                                        <span className={`block truncate ${isSelected ? 'font-medium' : 'font-normal'}`}>{plant.name}</span>
                                    )}
                                </Listbox.Option>
                            ))}
                        </Listbox.Options>
                    </Transition>
                </div>
            </Listbox>
        </div>
    )
}


