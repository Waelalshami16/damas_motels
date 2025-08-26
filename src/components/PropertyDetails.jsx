import { useState } from 'react'
import { Star, MapPin, Users, Bed, Bath, Wifi, Car, Utensils, Waves, Heart, Share, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

const PropertyDetails = ({ property, onBack, onBook }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  // Mock images for the property
  const images = [
    property.image,
    "/src/assets/home_screen.png",
    "/src/assets/booking_confirmation_screen.png",
    "/src/assets/user_profile_screen.png"
  ]

  const amenityIcons = {
    "Wi-Fi": Wifi,
    "موقف سيارات": Car,
    "مطبخ": Utensils,
    "مسبح": Waves,
    "تكييف": "❄️",
    "شاطئ خاص": "🏖️",
    "مطعم": "🍽️",
    "سبا": "💆",
    "حديقة": "🌳",
    "شواء": "🔥",
    "إطلالة جبلية": "🏔️",
    "إطلالة بحرية": "🌊",
    "شرفة": "🏠",
    "فناء داخلي": "🏛️",
    "تراث أصيل": "🏺",
    "موقع تاريخي": "🏛️"
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b z-10 px-4 py-3">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="font-semibold">تفاصيل العقار</h1>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setIsFavorite(!isFavorite)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Share className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative h-64 bg-gray-200">
        <img
          src={images[currentImageIndex]}
          alt={property.name}
          className="w-full h-full object-cover"
        />
        
        {/* Image Navigation */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full"
        >
          ←
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full"
        >
          →
        </button>

        {/* Image Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full ${
                index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Property Info */}
      <div className="p-4">
        {/* Title and Rating */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{property.name}</h2>
            <div className="flex items-center text-gray-600 mb-2">
              <MapPin className="h-4 w-4 mr-1" />
              <span>{property.address}</span>
            </div>
          </div>
          <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
            <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
            <span className="font-medium">{property.rating}</span>
          </div>
        </div>

        {/* Property Features */}
        <div className="flex items-center space-x-6 mb-6 text-gray-600">
          <div className="flex items-center">
            <Users className="h-5 w-5 mr-2" />
            <span>{property.maxGuests} ضيوف</span>
          </div>
          <div className="flex items-center">
            <Bed className="h-5 w-5 mr-2" />
            <span>{property.bedrooms} غرف</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-5 w-5 mr-2" />
            <span>{property.bathrooms} حمام</span>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">الوصف</h3>
          <p className="text-gray-700 leading-relaxed">{property.description}</p>
        </div>

        {/* Amenities */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">المرافق والخدمات</h3>
          <div className="grid grid-cols-2 gap-3">
            {property.amenities?.map((amenity, index) => {
              const IconComponent = amenityIcons[amenity]
              return (
                <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                  {typeof IconComponent === 'string' ? (
                    <span className="text-xl mr-3">{IconComponent}</span>
                  ) : IconComponent ? (
                    <IconComponent className="h-5 w-5 mr-3 text-blue-600" />
                  ) : (
                    <div className="w-5 h-5 mr-3 bg-blue-600 rounded-full"></div>
                  )}
                  <span className="text-gray-700">{amenity}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Map Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">الموقع</h3>
          <div className="bg-gray-100 h-48 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <MapPin className="h-8 w-8 mx-auto mb-2" />
              <p>خريطة الموقع</p>
              <p className="text-sm">{property.city}, سوريا</p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">التقييمات</h3>
          <div className="space-y-4">
            {/* Sample Review */}
            <div className="border-b border-gray-200 pb-4">
              <div className="flex items-center mb-2">
                <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                <div>
                  <p className="font-medium">أحمد محمد</p>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700">
                مكان رائع ونظيف، الموقع ممتاز والخدمة ممتازة. أنصح بشدة بالإقامة هنا.
              </p>
            </div>
            
            <Button variant="outline" className="w-full">
              عرض جميع التقييمات
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Booking Bar */}
      <div className="sticky bottom-0 bg-white border-t p-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">${property.dailyPrice}</span>
            <span className="text-gray-600"> / ليلة</span>
          </div>
          <Button 
            onClick={() => onBook && onBook(property)}
            className="bg-blue-600 hover:bg-blue-700 px-8"
          >
            احجز الآن
          </Button>
        </div>
      </div>
    </div>
  )
}

export default PropertyDetails

