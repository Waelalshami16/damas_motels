import { useState } from 'react'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import PropertyCard from './components/PropertyCard'
import PropertyDetails from './components/PropertyDetails'
import BookingForm from './components/BookingForm'
import LoginForm from './components/LoginForm'
import { mockProperties } from './data/mockData'
import './App.css'

function App() {
  const [properties, setProperties] = useState(mockProperties)
  const [filters, setFilters] = useState({})
  const [currentView, setCurrentView] = useState('home') // 'home', 'property', 'booking', 'login'
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [user, setUser] = useState(null)

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value }
    setFilters(newFilters)
    
    // Apply filters to properties
    let filteredProperties = mockProperties

    if (newFilters.city) {
      filteredProperties = filteredProperties.filter(p => p.city === newFilters.city)
    }
    
    if (newFilters.propertyType) {
      filteredProperties = filteredProperties.filter(p => p.propertyType === newFilters.propertyType)
    }
    
    if (newFilters.priceRange) {
      const [min, max] = newFilters.priceRange.split('-').map(p => p.replace('+', ''))
      filteredProperties = filteredProperties.filter(p => {
        if (max) {
          return p.dailyPrice >= parseInt(min) && p.dailyPrice <= parseInt(max)
        } else {
          return p.dailyPrice >= parseInt(min)
        }
      })
    }
    
    if (newFilters.guests) {
      filteredProperties = filteredProperties.filter(p => p.maxGuests >= parseInt(newFilters.guests))
    }

    setProperties(filteredProperties)
  }

  const handlePropertyClick = (property) => {
    setSelectedProperty(property)
    setCurrentView('property')
  }

  const handleBookNow = (property) => {
    if (!user) {
      setCurrentView('login')
      return
    }
    setSelectedProperty(property)
    setCurrentView('booking')
  }

  const handleLogin = (userData) => {
    setUser(userData)
    setCurrentView('home')
  }

  const handleBookingConfirm = (bookingDetails) => {
    // Simulate booking confirmation
    alert('تم تأكيد الحجز بنجاح! سيتم إرسال تفاصيل الحجز إلى بريدك الإلكتروني.')
    setCurrentView('home')
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'property':
        return (
          <PropertyDetails
            property={selectedProperty}
            onBack={() => setCurrentView('home')}
            onBook={handleBookNow}
          />
        )
      
      case 'booking':
        return (
          <BookingForm
            property={selectedProperty}
            onBack={() => setCurrentView('property')}
            onConfirm={handleBookingConfirm}
          />
        )
      
      case 'login':
        return (
          <LoginForm
            onBack={() => setCurrentView('home')}
            onLogin={handleLogin}
          />
        )
      
      default:
        return (
          <div className="min-h-screen bg-gray-50">
            <Header user={user} onLoginClick={() => setCurrentView('login')} />
            <FilterBar onFilterChange={handleFilterChange} />
            
            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {/* Hero Section */}
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  اكتشف أماكن إقامة مميزة في سوريا
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  من البيوت التراثية في دمشق إلى المنتجعات الساحلية في اللاذقية، 
                  اعثر على المكان المثالي لإقامتك
                </p>
              </div>

              {/* Properties Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {properties.map(property => (
                  <div key={property.id} onClick={() => handlePropertyClick(property)}>
                    <PropertyCard 
                      property={property} 
                      onBookNow={() => handleBookNow(property)}
                    />
                  </div>
                ))}
              </div>

              {/* No Results */}
              {properties.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">لا توجد عقارات تطابق معايير البحث</p>
                  <button 
                    onClick={() => {
                      setFilters({})
                      setProperties(mockProperties)
                    }}
                    className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
                  >
                    إعادة تعيين الفلاتر
                  </button>
                </div>
              )}
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-12 mt-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Damas Motels</h3>
                    <p className="text-gray-300">
                      منصة حجز أماكن الإقامة الرائدة في سوريا
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4">الشركة</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li><a href="#" className="hover:text-white">من نحن</a></li>
                      <li><a href="#" className="hover:text-white">اتصل بنا</a></li>
                      <li><a href="#" className="hover:text-white">الوظائف</a></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4">الدعم</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li><a href="#" className="hover:text-white">مركز المساعدة</a></li>
                      <li><a href="#" className="hover:text-white">الشروط والأحكام</a></li>
                      <li><a href="#" className="hover:text-white">سياسة الخصوصية</a></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4">للمضيفين</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li><a href="#" className="hover:text-white">أضف عقارك</a></li>
                      <li><a href="#" className="hover:text-white">دليل المضيف</a></li>
                      <li><a href="#" className="hover:text-white">الموارد</a></li>
                    </ul>
                  </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
                  <p>&copy; 2024 Damas Motels. جميع الحقوق محفوظة.</p>
                </div>
              </div>
            </footer>
          </div>
        )
    }
  }

  return renderCurrentView()
}

export default App
