import { useState } from 'react'
import { DONATION_AMOUNTS } from '../utils/constants'

/**
 * useDonation — UI state management for donation amount selection
 *
 * Manages which preset chip is selected and custom amount input.
 * Future integration: handleDonate() will call POST /api/donations
 *
 * Usage:
 *   const { selectedAmount, customAmount, handleAmountSelect, handleCustomInput, finalAmount } = useDonation()
 */
export function useDonation(defaultAmount = DONATION_AMOUNTS[1]) {
  const [selectedAmount, setSelectedAmount] = useState(defaultAmount)
  const [customAmount, setCustomAmount] = useState('')
  const [isCustom, setIsCustom] = useState(false)

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount)
    setIsCustom(false)
    setCustomAmount('')
  }

  const handleCustomInput = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '')
    setCustomAmount(value)
    setIsCustom(true)
    setSelectedAmount(null)
  }

  const handleCustomFocus = () => {
    setIsCustom(true)
    setSelectedAmount(null)
  }

  // The final amount to donate
  const finalAmount = isCustom ? parseInt(customAmount || '0', 10) : selectedAmount

  // Future: connect to POST /api/donations when backend is ready
  const handleDonate = () => {
    if (!finalAmount || finalAmount <= 0) return
    // TODO: integrate Razorpay / FastAPI
    console.log('DONATION PLACEHOLDER:', { amount: finalAmount })
    // When backend is ready:
    // const order = await fetch('/api/donations', { method: 'POST', body: JSON.stringify({ amount: finalAmount }) })
    // initRazorpay(order)
  }

  return {
    selectedAmount,
    customAmount,
    isCustom,
    finalAmount,
    handleAmountSelect,
    handleCustomInput,
    handleCustomFocus,
    handleDonate,
  }
}
