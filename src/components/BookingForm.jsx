import { useState } from 'react'
import { Calendar, Users, CreditCard, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

const BookingForm = ({ property, onBack, onConfirm }) => {
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    specialRequests: ''
  })

  const [paymentData, setPaymentData] = useState({
    paymentMethod: 'credit_card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  })

  const calculatePricing = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) {
      return { nights: 0, totalPrice: 0, serviceFee: 0, taxes: 0, grandTotal: 0 }
    }

    const checkIn = new Date(bookingData.checkIn)
    const checkOut = new Date(bookingData.checkOut)
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))
    
    const totalPrice = property.dailyPrice * nights
    const serviceFee = totalPrice * 0.05 // 5% service fee
    const taxes = totalPrice * 0.10 // 10% taxes
    const grandTotal = totalPrice + serviceFee + taxes

    return { nights, totalPrice, serviceFee, taxes, grandTotal }
  }

  const pricing = calculatePricing()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const bookingDetails = {
      property: property,
      booking: bookingData,
      payment: paymentData,
      pricing: pricing
    }
    
    onConfirm && onConfirm(bookingDetails)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b z-10 px-4 py-3">
        <div className="flex items-center">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full mr-3">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold">تأكيد الحجز</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Property Summary */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex space-x-4">
            <img
              src={property.image}
              alt={property.name}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{property.name}</h3>
              <p className="text-gray-600 text-sm">{property.address}</p>
              <div className="flex items-center mt-1">
                <span className="text-yellow-400">★</span>
                <span className="text-sm text-gray-600 ml-1">{property.rating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Details */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">تفاصيل الحجز</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="inline h-4 w-4 mr-1" />
                تاريخ الدخول
              </label>
              <input
                type="date"
                value={bookingData.checkIn}
                onChange={(e) => setBookingData({...bookingData, checkIn: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="inline h-4 w-4 mr-1" />
                تاريخ المغادرة
              </label>
              <input
                type="date"
                value={bookingData.checkOut}
                onChange={(e) => setBookingData({...bookingData, checkOut: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Users className="inline h-4 w-4 mr-1" />
              عدد الضيوف
            </label>
            <select
              value={bookingData.guests}
              onChange={(e) => setBookingData({...bookingData, guests: parseInt(e.target.value)})}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {[...Array(property.maxGuests)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} {i + 1 === 1 ? 'ضيف' : 'ضيوف'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              طلبات خاصة (اختياري)
            </label>
            <textarea
              value={bookingData.specialRequests}
              onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
              placeholder="أي طلبات أو ملاحظات خاصة..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
            />
          </div>
        </div>

        {/* Price Breakdown */}
        {pricing.nights > 0 && (
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">تفاصيل السعر</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>${property.dailyPrice} × {pricing.nights} ليالي</span>
                <span>${pricing.totalPrice.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-gray-600">
                <span>رسوم الخدمة</span>
                <span>${pricing.serviceFee.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-gray-600">
                <span>الضرائب</span>
                <span>${pricing.taxes.toFixed(2)}</span>
              </div>
              
              <div className="border-t pt-3">
                <div className="flex justify-between font-semibold text-lg">
                  <span>المجموع الكلي</span>
                  <span>${pricing.grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Method */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">
            <CreditCard className="inline h-5 w-5 mr-2" />
            طريقة الدفع
          </h3>
          
          <div className="space-y-4">
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="credit_card"
                  checked={paymentData.paymentMethod === 'credit_card'}
                  onChange={(e) => setPaymentData({...paymentData, paymentMethod: e.target.value})}
                  className="mr-2"
                />
                بطاقة ائتمان
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="paypal"
                  checked={paymentData.paymentMethod === 'paypal'}
                  onChange={(e) => setPaymentData({...paymentData, paymentMethod: e.target.value})}
                  className="mr-2"
                />
                PayPal
              </label>
            </div>

            {paymentData.paymentMethod === 'credit_card' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    رقم البطاقة
                  </label>
                  <input
                    type="text"
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})}
                    placeholder="1234 5678 9012 3456"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      تاريخ الانتهاء
                    </label>
                    <input
                      type="text"
                      value={paymentData.expiryDate}
                      onChange={(e) => setPaymentData({...paymentData, expiryDate: e.target.value})}
                      placeholder="MM/YY"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      value={paymentData.cvv}
                      onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})}
                      placeholder="123"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    اسم حامل البطاقة
                  </label>
                  <input
                    type="text"
                    value={paymentData.cardholderName}
                    onChange={(e) => setPaymentData({...paymentData, cardholderName: e.target.value})}
                    placeholder="الاسم كما يظهر على البطاقة"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <Button 
          type="submit" 
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 text-lg"
          disabled={pricing.nights === 0}
        >
          تأكيد الحجز والدفع
        </Button>
      </form>
    </div>
  )
}

export default BookingForm

