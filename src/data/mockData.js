// Mock data for properties
export const mockProperties = [
  {
    id: 1,
    name: "فندق دمشق الكبير",
    city: "دمشق",
    address: "شارع الثورة، دمشق",
    propertyType: "فندق",
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    dailyPrice: 120,
    monthlyPrice: 3000,
    rating: 4.5,
    image: "/src/assets/home_screen.png",
    amenities: ["Wi-Fi", "تكييف", "مطبخ", "موقف سيارات", "مسبح"],
    description: "فندق فاخر في قلب دمشق مع إطلالة رائعة على المدينة القديمة. يوفر جميع وسائل الراحة الحديثة.",
    isApproved: true,
    isActive: true
  },
  {
    id: 2,
    name: "شقة عصرية في اللاذقية",
    city: "اللاذقية",
    address: "كورنيش اللاذقية",
    propertyType: "شقة",
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    dailyPrice: 80,
    monthlyPrice: 2000,
    rating: 4.2,
    image: "/src/assets/property_details_screen.png",
    amenities: ["Wi-Fi", "تكييف", "إطلالة بحرية", "شرفة"],
    description: "شقة حديثة مطلة على البحر الأبيض المتوسط، مجهزة بالكامل ومناسبة للعائلات.",
    isApproved: true,
    isActive: true
  },
  {
    id: 3,
    name: "بيت تراثي في البلدة القديمة",
    city: "دمشق",
    address: "البلدة القديمة، دمشق",
    propertyType: "بيت",
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 8,
    dailyPrice: 150,
    monthlyPrice: 4000,
    rating: 4.8,
    image: "/src/assets/splash_screen.png",
    amenities: ["Wi-Fi", "فناء داخلي", "تراث أصيل", "موقع تاريخي"],
    description: "بيت دمشقي أصيل في البلدة القديمة، يجمع بين الأصالة والحداثة.",
    isApproved: true,
    isActive: true
  },
  {
    id: 4,
    name: "منتجع ساحلي في طرطوس",
    city: "طرطوس",
    address: "الساحل السوري، طرطوس",
    propertyType: "منتجع",
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    dailyPrice: 200,
    monthlyPrice: 5500,
    rating: 4.7,
    image: "/src/assets/booking_confirmation_screen.png",
    amenities: ["Wi-Fi", "مسبح", "شاطئ خاص", "مطعم", "سبا"],
    description: "منتجع فاخر على الساحل السوري مع شاطئ خاص وخدمات متميزة.",
    isApproved: true,
    isActive: true
  },
  {
    id: 5,
    name: "شقة اقتصادية في حلب",
    city: "حلب",
    address: "الفرقان، حلب",
    propertyType: "شقة",
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    dailyPrice: 50,
    monthlyPrice: 1200,
    rating: 4.0,
    image: "/src/assets/user_profile_screen.png",
    amenities: ["Wi-Fi", "تكييف", "مطبخ"],
    description: "شقة نظيفة ومريحة بأسعار معقولة، مناسبة للإقامات القصيرة والطويلة.",
    isApproved: true,
    isActive: true
  },
  {
    id: 6,
    name: "فيلا فاخرة في السويداء",
    city: "السويداء",
    address: "جبل العرب، السويداء",
    propertyType: "بيت",
    bedrooms: 5,
    bathrooms: 4,
    maxGuests: 10,
    dailyPrice: 300,
    monthlyPrice: 8000,
    rating: 4.9,
    image: "/src/assets/add_property_screen.png",
    amenities: ["Wi-Fi", "حديقة", "مسبح خاص", "شواء", "إطلالة جبلية"],
    description: "فيلا فاخرة في جبل العرب مع إطلالة خلابة وحديقة واسعة.",
    isApproved: true,
    isActive: true
  }
]

// Mock user data
export const mockUser = {
  id: 1,
  firstName: "أحمد",
  lastName: "الفارسي",
  email: "ahmed.alfarsi@email.com",
  phone: "+963 50 123 4567",
  profilePicture: "/src/assets/user_profile_screen.png",
  userType: "guest",
  preferredLanguage: "ar"
}

// Mock bookings data
export const mockBookings = [
  {
    id: 1,
    propertyId: 1,
    propertyName: "فندق دمشق الكبير",
    checkIn: "2024-10-26",
    checkOut: "2024-10-28",
    numGuests: 2,
    totalPrice: 240,
    serviceFee: 12,
    taxes: 24,
    grandTotal: 276,
    status: "confirmed",
    paymentStatus: "paid"
  },
  {
    id: 2,
    propertyId: 2,
    propertyName: "شقة عصرية في اللاذقية",
    checkIn: "2024-11-15",
    checkOut: "2024-11-20",
    numGuests: 4,
    totalPrice: 400,
    serviceFee: 20,
    taxes: 40,
    grandTotal: 460,
    status: "pending",
    paymentStatus: "pending"
  }
]

