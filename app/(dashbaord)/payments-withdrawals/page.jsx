import React from 'react'
import CardData from '@/app/(dashbaord)/_components/Payments/CardData'
import ServiceProviderEarnings from '@/app/(dashbaord)/_components/Payments/ServiceProviderEarnings'
import RecentWithdrawalRequests from '@/app/(dashbaord)/_components/Payments/RecentWithdrawalRequests'
import PaymentHistory from '@/app/(dashbaord)/_components/Payments/PaymentHistory'
import CommissionSettings from '@/app/(dashbaord)/_components/Payments/CommissionSettings'
export default function PaymentsWithdrawals() {
    return (
        <div className='space-y-6'>
            <CardData />
            <ServiceProviderEarnings />
            <RecentWithdrawalRequests/>
            <PaymentHistory/>
            <CommissionSettings/>
        </div>
    )
}
