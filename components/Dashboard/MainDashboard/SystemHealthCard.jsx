import React from 'react'
import { Users, Timer, Zap, TrendingUp } from 'lucide-react'

// Dashboard data - declare at top
const dashboardData = [
  {
    id: 1,
    title: 'Uptime',
    value: '99.9%',
    timePeriod: 'Overall',
    icon: Timer, 
  },
  {
    id: 2,
    title: 'Response Time',
    value: '47 ms',
    timePeriod: 'Average',
    icon: Zap, 
  },
  {
    id: 3,
    title: 'Active Users',
    value: '1,247',
    timePeriod: 'Currently Active',
    icon: Users, 
  },
];


export default function SystemHealthCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-roboto">
      {dashboardData.map((card) => {
        const IconComponent = card.icon
        return (
          <div key={card.id} className="bg-white rounded-lg p-6  border border-[#E9E9E]">
            {/* Icon */}
            <div className="flex flex-col items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-[#1141CB1A] rounded-full flex items-center justify-center">
                <IconComponent className="w-5 h-5 text-[#1E90FF]" />
              </div>
              {/* Title */}
              <div className="">
                <p className="text-lg text-[#444950] font-bold">{card.title}</p>
              </div>
            </div>

            <div className="flex items-center justify-center pt-2">
              {/* Value */}
              <div>
                <h3 className="text-3xl font-bold text-gray-900">{card.value}</h3>
              </div>


              
            </div>
          </div>
        )
      })}
    </div>
  )
}
