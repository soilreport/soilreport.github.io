import React from 'react'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Legend,
} from 'recharts'

export function TimeSeriesChart({ data }) {
    return (
        <div className="h-64 w-full">
            <ResponsiveContainer>
                <LineChart data={data} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="moisture" stroke="#6366F1" dot={false} strokeWidth={2} />
                    <Line type="monotone" dataKey="temperature" stroke="#F59E0B" dot={false} strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}

export function BarSummaryChart({ data }) {
    // Aggregate by day
    const byDay = data.reduce((acc, item) => {
        const day = item.timestamp.split('T')[0]
        if (!acc[day]) acc[day] = { day, moisture: 0, temperature: 0, count: 0 }
        acc[day].moisture += item.moisture
        acc[day].temperature += item.temperature
        acc[day].count += 1
        return acc
    }, {})
    const aggregated = Object.values(byDay).map((d) => ({
        day: d.day,
        moisture: Number((d.moisture / d.count).toFixed(2)),
        temperature: Number((d.temperature / d.count).toFixed(2)),
    }))

    return (
        <div className="h-64 w-full">
            <ResponsiveContainer>
                <BarChart data={aggregated} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="moisture" fill="#6366F1" />
                    <Bar dataKey="temperature" fill="#F59E0B" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}


