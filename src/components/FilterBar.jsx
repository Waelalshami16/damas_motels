import { Filter, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'

const FilterBar = ({ onFilterChange }) => {
  const cities = ['دمشق', 'اللاذقية', 'طرطوس', 'حلب', 'حمص', 'السويداء']
  const propertyTypes = ['بيت', 'شقة', 'فندق', 'منتجع']

  return (
    <div className="bg-white border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-4">
          {/* City Filter */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">المدينة:</label>
            <select 
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => onFilterChange && onFilterChange('city', e.target.value)}
            >
              <option value="">جميع المدن</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* Property Type Filter */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">نوع العقار:</label>
            <select 
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => onFilterChange && onFilterChange('propertyType', e.target.value)}
            >
              <option value="">جميع الأنواع</option>
              {propertyTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">السعر:</label>
            <select 
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => onFilterChange && onFilterChange('priceRange', e.target.value)}
            >
              <option value="">جميع الأسعار</option>
              <option value="0-50">$0 - $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100-200">$100 - $200</option>
              <option value="200+">$200+</option>
            </select>
          </div>

          {/* Guests */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">الضيوف:</label>
            <select 
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => onFilterChange && onFilterChange('guests', e.target.value)}
            >
              <option value="">أي عدد</option>
              <option value="1">1 ضيف</option>
              <option value="2">2 ضيوف</option>
              <option value="4">4 ضيوف</option>
              <option value="6">6 ضيوف</option>
              <option value="8">8+ ضيوف</option>
            </select>
          </div>

          {/* More Filters Button */}
          <Button variant="outline" size="sm" className="flex items-center space-x-2">
            <SlidersHorizontal className="h-4 w-4" />
            <span>المزيد من الفلاتر</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default FilterBar

