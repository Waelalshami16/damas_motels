import { Star, MapPin, Users, Bed, Bath } from 'lucide-react'
import { Button } from '@/components/ui/button'

const PropertyCard = ({ property, onBookNow }) => {
  const handleBookClick = (e) => {
    e.stopPropagation() // Prevent triggering the card click
    onBookNow && onBookNow(property)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
      {/* Property Image */}
      <div className="relative h-48 bg-gray-200">
        {property.image ? (
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span>صورة العقار</span>
          </div>
        )}
        
        {/* Favorite button */}
        <button 
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
          onClick={(e) => e.stopPropagation()}
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Property Details */}
      <div className="p-4">
        {/* Location and Rating */}
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center text-gray-600 text-sm">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{property.city}, سوريا</span>
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium ml-1">{property.rating}</span>
          </div>
        </div>

        {/* Property Name */}
        <h3 className="font-semibold text-lg mb-2 text-gray-900 line-clamp-1">
          {property.name}
        </h3>

        {/* Property Features */}
        <div className="flex items-center space-x-4 text-gray-600 text-sm mb-3">
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            <span>{property.maxGuests} ضيوف</span>
          </div>
          <div className="flex items-center">
            <Bed className="h-4 w-4 mr-1" />
            <span>{property.bedrooms} غرف</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-4 w-4 mr-1" />
            <span>{property.bathrooms} حمام</span>
          </div>
        </div>

        {/* Price and Book Button */}
        <div className="flex justify-between items-center">
          <div>
            <span className="text-xl font-bold text-gray-900">${property.dailyPrice}</span>
            <span className="text-gray-600 text-sm"> / ليلة</span>
          </div>
          <Button 
            size="sm" 
            className="bg-blue-600 hover:bg-blue-700"
            onClick={handleBookClick}
          >
            احجز الآن
          </Button>
        </div>
      </div>
    </div>
  )
}

export default PropertyCard

