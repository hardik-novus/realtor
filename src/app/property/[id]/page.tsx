'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Home as HomeIcon, 
  MapPin, 
  Bed, 
  Bath, 
  Ruler, 
  Car,
  Calendar,
  Share2,
  Heart,
  ArrowLeft,
  Star,
  Phone,
  Mail,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Wifi,
  Shield,
  TreePine,
  Waves,
  Mountain,
  Linkedin,
  Instagram,
  Facebook,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../../components/Footer';

export default function PropertyDetails() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  // Sample property data - in real app this would come from props or API
  const property = {
    id: 1,
    title: 'Modern Luxury Estate with Pool',
    price: '$2,500,000',
    location: 'San Francisco, California',
    address: '1234 Pacific Heights, San Francisco, CA 94115',
    bedrooms: 5,
    bathrooms: 4,
    sqft: '4,200',
    lotSize: '0.35 acres',
    yearBuilt: 2020,
    propertyType: 'Single Family Home',
    status: 'For Sale',
    description: 'Stunning modern estate featuring panoramic city views, premium finishes, and resort-style amenities. This architectural masterpiece offers the perfect blend of luxury and functionality with its open-concept design, high-end appliances, and seamless indoor-outdoor living.',
    features: [
      'Swimming Pool with Spa',
      'Wine Cellar',
      'Home Theater',
      'Gourmet Kitchen',
      'Master Suite with Walk-in Closet',
      'Three-Car Garage',
      'Smart Home Technology',
      'Solar Panels',
      'Landscaped Garden',
      'City Views'
    ],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop'
    ],
    agent: {
      name: 'Hardik Patel',
      title: 'Licensed Canadian Realtor',
      phone: '+1 (555) 123-4567',
      email: 'hardik.patel@canadianrealtor.ca',
      image: '/realtor/hardik-patel.png',
      rating: 4.9,
      reviews: 127,
      experience: '10+ Years Experience',
      specialties: ['Residential Sales', 'Investment Properties', 'First-Time Buyers'],
      languages: ['English', 'Hindi', 'Punjabi']
    },
    neighborhood: {
      walkScore: 85,
      transitScore: 78,
      bikeScore: 92,
      schools: 'Excellent',
      crime: 'Very Low'
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <HomeIcon className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-slate-800">Canadian Realtor</span>
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-slate-600 hover:text-blue-600 transition-colors">
                Home
              </Link>
              <Link href="/#properties" className="text-slate-600 hover:text-blue-600 transition-colors">
                Properties
              </Link>
              <Link href="/#about" className="text-slate-600 hover:text-blue-600 transition-colors">
                About
              </Link>
              <Link href="/#contact" className="text-slate-600 hover:text-blue-600 transition-colors">
                Contact
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-slate-600 hover:text-blue-600 transition-colors">
                <Share2 className="h-5 w-5" />
              </button>
              <button 
                onClick={() => setIsFavorited(!isFavorited)}
                className={`transition-colors ${isFavorited ? 'text-red-500' : 'text-slate-600 hover:text-red-500'}`}
              >
                <Heart className={`h-5 w-5 ${isFavorited ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Back Button */}
      <div className="pt-16 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Properties
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="relative">
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src={property.images[currentImageIndex]}
                  alt={property.title}
                  width={800}
                  height={500}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full transition-all"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full transition-all"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {property.images.length}
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="flex space-x-2 mt-4 overflow-x-auto">
                {property.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden ${
                      currentImageIndex === index ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`Property view ${index + 1}`}
                      width={80}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Property Header */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                  <div className="flex items-center text-gray-600 mb-2">
                    <MapPin className="h-5 w-5 mr-2" />
                    <span>{property.address}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600 mb-1">{property.price}</div>
                  <div className="text-sm text-gray-500">{property.status}</div>
                </div>
              </div>

              {/* Property Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-t border-b border-gray-200">
                <div className="text-center">
                  <Bed className="h-6 w-6 text-gray-600 mx-auto mb-1" />
                  <div className="text-lg font-semibold text-gray-900">{property.bedrooms}</div>
                  <div className="text-sm text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center">
                  <Bath className="h-6 w-6 text-gray-600 mx-auto mb-1" />
                  <div className="text-lg font-semibold text-gray-900">{property.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center">
                  <Ruler className="h-6 w-6 text-gray-600 mx-auto mb-1" />
                  <div className="text-lg font-semibold text-gray-900">{property.sqft}</div>
                  <div className="text-sm text-gray-600">Sq Ft</div>
                </div>
                <div className="text-center">
                  <Car className="h-6 w-6 text-gray-600 mx-auto mb-1" />
                  <div className="text-lg font-semibold text-gray-900">3</div>
                  <div className="text-sm text-gray-600">Garage</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Property</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{property.description}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center text-gray-700">
                  <Calendar className="h-5 w-5 mr-3 text-blue-600" />
                  <span>Built in {property.yearBuilt}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <HomeIcon className="h-5 w-5 mr-3 text-blue-600" />
                  <span>{property.propertyType}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Ruler className="h-5 w-5 mr-3 text-blue-600" />
                  <span>Lot Size: {property.lotSize}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Mountain className="h-5 w-5 mr-3 text-blue-600" />
                  <span>City Views</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Features & Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((feature, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Neighborhood Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Neighborhood</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{property.neighborhood.walkScore}</div>
                  <div className="text-sm text-gray-600">Walk Score</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{property.neighborhood.transitScore}</div>
                  <div className="text-sm text-gray-600">Transit Score</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{property.neighborhood.bikeScore}</div>
                  <div className="text-sm text-gray-600">Bike Score</div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700">Schools</span>
                  <span className="font-semibold text-green-600">{property.neighborhood.schools}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700">Crime Rate</span>
                  <span className="font-semibold text-green-600">{property.neighborhood.crime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Agent */}
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Your Realtor</h3>
              
              <div className="flex items-center mb-6">
                <Image
                  src={property.agent.image}
                  alt={property.agent.name}
                  width={80}
                  height={80}
                  className="w-20 h-20 rounded-full object-cover mr-4 border-4 border-blue-100"
                />
                <div>
                  <div className="font-bold text-gray-900 text-lg">{property.agent.name}</div>
                  <div className="text-sm text-blue-600 font-medium">{property.agent.title}</div>
                  <div className="text-sm text-gray-600">{property.agent.experience}</div>
                  <div className="flex items-center mt-2">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">
                      {property.agent.rating} ({property.agent.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* Agent Specialties */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Specialties</h4>
                <div className="flex flex-wrap gap-2">
                  {property.agent.specialties.map((specialty, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {property.agent.languages.map((language, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {language}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Hardik
                </button>
                <button className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Send Message
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center">
                  <Mail className="h-5 w-5 mr-2" />
                  Email Hardik
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600 mb-2">Direct Contact</div>
                <div className="text-sm text-gray-900 font-medium">{property.agent.phone}</div>
                <div className="text-sm text-gray-900 font-medium">{property.agent.email}</div>
                
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <div className="text-xs text-blue-800 font-medium mb-1">Quick Response Guarantee</div>
                  <div className="text-xs text-blue-700">Hardik responds within 2 hours during business hours</div>
                </div>
              </div>
            </div>

            {/* Schedule Tour */}
            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Schedule a Tour</h3>
              <p className="text-gray-700 mb-4">Book a private showing with Hardik to see this property in person.</p>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Schedule with Hardik
              </button>
            </div>

            {/* Property Facts */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Property Facts</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Property Type</span>
                  <span className="font-semibold">{property.propertyType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Year Built</span>
                  <span className="font-semibold">{property.yearBuilt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Lot Size</span>
                  <span className="font-semibold">{property.lotSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Square Feet</span>
                  <span className="font-semibold">{property.sqft}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bedrooms</span>
                  <span className="font-semibold">{property.bedrooms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bathrooms</span>
                  <span className="font-semibold">{property.bathrooms}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
