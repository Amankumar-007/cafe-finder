// src/components/CafeFinder.js
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CafeFinder = ({ initialLocation, userLocation }) => {
  const [location, setLocation] = useState(initialLocation || '');
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [inputValue, setInputValue] = useState(initialLocation || '');
  const [error, setError] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [favorites, setFavorites] = useState([]);
  const [showMap, setShowMap] = useState(true);
  
  const finderRef = useRef(null);
  const searchBoxRef = useRef(null);
  const mapRef = useRef(null);
  const horizontalScrollRef = useRef(null);
  const mapInstance = useRef(null);

  const API_KEY = "206bf1f9753640d1a449b5fbc95b71e4";

  useEffect(() => {
    if (initialLocation) {
      setLocation(initialLocation);
      setTimeout(() => searchCafes(), 1000);
    }
  }, [initialLocation]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(searchBoxRef.current, {
        scrollTrigger: {
          trigger: finderRef.current,
          start: "top 80%",
        },
        duration: 1.2,
        y: 60,
        opacity: 0,
        ease: "power3.out"
      });
    }, finderRef);

    initializeMap();

    return () => {
      ctx.revert();
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  const searchCafes = async () => {
    const trimmedLocation = location.trim();
    
    // Input validation
    if (!trimmedLocation) {
      setError('Please enter a location to search for coffee shops');
      return;
    }
    
    if (trimmedLocation.length < 2) {
      setError('Please enter at least 2 characters for location');
      return;
    }
    
    if (trimmedLocation.length > 100) {
      setError('Location name is too long. Please enter a shorter location.');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const requestOptions = { method: 'GET' };

      const geocodeUrl = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(location)}&apiKey=${API_KEY}`;
      
      const geocodeResponse = await fetch(geocodeUrl, requestOptions);
      if (!geocodeResponse.ok) {
        throw new Error(`Geocoding failed: ${geocodeResponse.status}`);
      }
      
      const geocodeResult = await geocodeResponse.json();
      
      if (geocodeResult.features && geocodeResult.features.length > 0) {
        const [lng, lat] = geocodeResult.features[0].geometry.coordinates;
        
        if (mapInstance.current) {
          mapInstance.current.setView([lat, lng], 14);
        }
        
        const placesUrl = `https://api.geoapify.com/v2/places?categories=catering.cafe,catering.cafe.coffee_shop,catering.cafe.coffee&filter=circle:${lng},${lat},5000&limit=20&apiKey=${API_KEY}`;
        
        const placesResponse = await fetch(placesUrl, requestOptions);
        
        if (!placesResponse.ok) {
          throw new Error(`Places search failed: ${placesResponse.status}`);
        }
        
        const placesResult = await placesResponse.json();
        
        if (placesResult.features && placesResult.features.length > 0) {
          const cafeDataPromises = placesResult.features.map(async (place, index) => {
            const cafeImage = await getCafeImage(place.properties.name || 'coffee shop');
            
            return {
              id: place.properties.place_id || Math.random().toString(),
              name: place.properties.name || 'Unnamed Cafe',
              rating: place.properties.rating || (4.0 + Math.random() * 1).toFixed(1),
              address: place.properties.formatted || place.properties.address_line1 || 'Address not available',
              lat: place.geometry.coordinates[1],
              lng: place.geometry.coordinates[0],
              category: place.properties.categories?.[0] || 'cafe',
              website: place.properties.website || null,
              phone: place.properties.phone || null,
              image: cafeImage,
              price: '$' + (15 + Math.floor(Math.random() * 20)),
              description: generateCafeDescription(),
              amenities: generateAmenities(),
              openStatus: Math.random() > 0.2 ? 'Open' : 'Closed',
              distance: userLocation ? calculateDistance(userLocation.latitude, userLocation.longitude, place.geometry.coordinates[1], place.geometry.coordinates[0]) : ((Math.random() * 2) + 0.1).toFixed(1) + ' km',
              reviewCount: Math.floor(Math.random() * 500) + 50,
              specialty: generateSpecialty(),
              hours: generateHours(),
              wifiQuality: Math.floor(Math.random() * 5) + 1,
              noiseLevel: ['Quiet', 'Moderate', 'Lively'][Math.floor(Math.random() * 3)],
              powerOutlets: Math.random() > 0.3,
              crowdLevel: Math.floor(Math.random() * 100)
            };
          });
          
          const cafeData = await Promise.all(cafeDataPromises);
          setCafes(sortCafes(cafeData, sortBy));
          addMarkersToMap(cafeData);
          animateHorizontalCards();
        } else {
          setError('No cafes found in this area. Try searching in a larger city.');
          setCafes([]);
        }
      } else {
        setError('Location not found. Please try a different address.');
      }
    } catch (error) {
      setError(`Error searching for cafes: ${error.message}`);
    }
    
    setLoading(false);
  };

  const getCafeImage = async (cafeName) => {
    const cafeImages = [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
      'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
      'https://images.unsplash.com/photo-1497636577773-f1231844b336?w=400&h=300&fit=crop&crop=center&auto=format&q=80',
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=400&h=300&fit=crop&crop=center&auto=format&q=80'
    ];
    
    return cafeImages[Math.floor(Math.random() * cafeImages.length)];
  };

  const generateCafeDescription = () => {
    const descriptions = [
      'Artisanal coffee with a cozy atmosphere perfect for work or relaxation',
      'Locally sourced beans roasted daily in this charming neighborhood spot',
      'Modern industrial design meets exceptional specialty coffee culture',
      'Traditional coffeehouse with vintage charm and homemade pastries',
      'Third-wave coffee experience with single-origin selections',
      'Quiet reading nook with excellent WiFi and comfortable seating'
    ];
    return descriptions[Math.floor(Math.random() * descriptions.length)];
  };

  const generateAmenities = () => {
    const allAmenities = ['WiFi', 'Outdoor Seating', 'Pet Friendly', 'Vegan Options', 'Live Music', 'Study Area', 'Parking', 'Takeout', 'Delivery'];
    const numAmenities = Math.floor(Math.random() * 5) + 3;
    return allAmenities.sort(() => 0.5 - Math.random()).slice(0, numAmenities);
  };

  const generateSpecialty = () => {
    const specialties = ['Espresso', 'Pour Over', 'Cold Brew', 'Latte Art', 'Single Origin', 'Nitro Coffee'];
    return specialties[Math.floor(Math.random() * specialties.length)];
  };

  const generateHours = () => {
    const opens = [6, 7, 8];
    const closes = [18, 19, 20, 21];
    return `${opens[Math.floor(Math.random() * opens.length)]}:00 AM - ${closes[Math.floor(Math.random() * closes.length)]}:00 PM`;
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return (R * c).toFixed(1) + ' km';
  };

  const initializeMap = async () => {
    if (!document.querySelector('#leaflet-css')) {
      const leafletCSS = document.createElement('link');
      leafletCSS.id = 'leaflet-css';
      leafletCSS.rel = 'stylesheet';
      leafletCSS.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(leafletCSS);
    }

    if (!window.L) {
      const leafletJS = document.createElement('script');
      leafletJS.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      leafletJS.onload = createMap;
      document.head.appendChild(leafletJS);
    } else {
      createMap();
    }
  };

  const createMap = () => {
    try {
      if (!mapRef.current) return;
      
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }

      const container = window.L.DomUtil.get(mapRef.current);
      if (container != null) {
        container._leaflet_id = null;
      }
      
      const newMapInstance = window.L.map(mapRef.current).setView([28.6517178, 77.2219388], 13);
      
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(newMapInstance);

      mapInstance.current = newMapInstance;
      setError('');
    } catch (err) {
      setError('Failed to initialize map.');
    }
  };

  const addMarkersToMap = (cafeData) => {
    if (!mapInstance.current) return;

    mapInstance.current.eachLayer((layer) => {
      if (layer instanceof window.L.Marker) {
        mapInstance.current.removeLayer(layer);
      }
    });

    const coffeeIcon = window.L.divIcon({
      html: '<div class="w-8 h-8 bg-amber-500 rounded-full border-3 border-white shadow-lg flex items-center justify-center text-white text-sm font-bold">☕</div>',
      iconSize: [32, 32],
      className: 'custom-marker'
    });

    const markers = [];

    cafeData.forEach((cafe) => {
      const marker = window.L.marker([cafe.lat, cafe.lng], { icon: coffeeIcon })
        .addTo(mapInstance.current);

      markers.push(marker);

      const popupContent = `
        <div class="p-4 max-w-sm">
          <img src="${cafe.image}" alt="${cafe.name}" class="w-full h-32 object-cover rounded-lg mb-3" />
          <h3 class="text-lg font-semibold text-gray-900 mb-2">${cafe.name}</h3>
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center">
              <span class="text-amber-500 mr-1">★</span>
              <span class="text-sm font-medium">${cafe.rating}</span>
            </div>
            <span class="text-lg font-bold text-amber-600">${cafe.price}</span>
          </div>
          <p class="text-gray-600 text-sm mb-3 line-clamp-2">${cafe.description}</p>
          <div class="flex items-center justify-between text-xs text-gray-500">
            <span>${cafe.openStatus}</span>
            <span>${cafe.distance}</span>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
    });

    if (markers.length > 0) {
      const group = new window.L.featureGroup(markers);
      mapInstance.current.fitBounds(group.getBounds().pad(0.1));
    }
  };

  const animateHorizontalCards = () => {
    if (horizontalScrollRef.current) {
      gsap.from('.horizontal-cafe-card', {
        duration: 0.8,
        x: 100,
        opacity: 0,
        stagger: 0.1,
        ease: "power3.out"
      });
    }
  };

  const sortCafes = (cafes, sortBy) => {
    return [...cafes].sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return parseFloat(b.rating) - parseFloat(a.rating);
        case 'distance':
          return parseFloat(a.distance) - parseFloat(b.distance);
        case 'price':
          return parseInt(a.price.replace('$', '')) - parseInt(b.price.replace('$', ''));
        default:
          return 0;
      }
    });
  };

  const toggleFavorite = (cafeId) => {
    setFavorites(prev => 
      prev.includes(cafeId) 
        ? prev.filter(id => id !== cafeId)
        : [...prev, cafeId]
    );
  };

  const filteredCafes = cafes.filter(cafe => {
    switch (selectedFilter) {
      case 'open':
        return cafe.openStatus === 'Open';
      case 'highly-rated':
        return parseFloat(cafe.rating) >= 4.5;
      case 'nearby':
        return parseFloat(cafe.distance) <= 1;
      case 'favorites':
        return favorites.includes(cafe.id);
      default:
        return true;
    }
  });

  return (
    <section id="finder" ref={finderRef} className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Minimal Header */}
    <div ref={searchBoxRef} className="text-center mb-12">
      <div className="inline-flex items-center bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
        <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 animate-pulse"></span>
        COFFEE FINDER
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
        Find Great <span className="text-amber-600">Coffee</span>
      </h1>
      <p className="text-gray-600 mb-8 max-w-xl mx-auto">
        Discover exceptional coffee shops and roasteries near you
      </p>

      {/* Enhanced Search Section */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/20">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Main Search Input */}
            <div className="flex-1 relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
              <div className="relative flex items-center">
                <div className="absolute left-4 text-amber-500 text-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Enter city, neighborhood, or address..."
                  value={location}
                  onChange={(e) => {
                    const value = e.target.value;
                    setLocation(value);
                    setInputValue(value);
                    if (error) setError('');
                  }}
                  onFocus={() => setIsInputFocused(true)}
                  onBlur={() => setIsInputFocused(false)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      searchCafes();
                    }
                  }}
                  disabled={loading}
                  className={`w-full pl-12 pr-4 py-4 bg-gray-50 border-2 ${
                    error 
                      ? 'border-red-300 focus:border-red-400' 
                      : isInputFocused 
                        ? 'border-amber-400 focus:border-amber-500' 
                        : 'border-gray-200 focus:border-amber-400'
                  } rounded-2xl focus:ring-4 focus:ring-amber-100 outline-none transition-all duration-300 text-gray-900 placeholder-gray-500 font-medium ${
                    loading ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                />
                {location && (
                  <button
                    onClick={() => {
                      setLocation('');
                      setError('');
                    }}
                    className="absolute right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              
              {/* Quick Location Suggestions */}
              <div className="mt-3 flex flex-wrap gap-2">
                {['New York', 'San Francisco', 'Seattle', 'Portland', 'Austin'].map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      setLocation(city);
                      setError('');
                      setTimeout(() => searchCafes(), 100);
                    }}
                    className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-700 text-sm font-medium rounded-full transition-all duration-200 hover:scale-105"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Controls */}
            <div className="flex gap-3">
              {/* Sort Dropdown */}
              <div className="relative group">
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCafes(sortCafes(cafes, e.target.value));
                  }}
                  className="appearance-none pl-4 pr-10 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none transition-all duration-300 text-gray-700 font-medium cursor-pointer hover:bg-gray-100"
                >
                  <option value="rating">⭐ Top Rated</option>
                  <option value="distance">📍 Nearest</option>
                  <option value="price">💰 Price</option>
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              
              {/* Map Toggle */}
              <button
                onClick={() => setShowMap(!showMap)}
                className={`px-4 py-4 rounded-2xl border-2 transition-all duration-300 font-medium ${
                  showMap 
                    ? 'bg-amber-500 text-white border-amber-500 hover:bg-amber-600' 
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {showMap ? '📋 List' : '🗺️ Map'}
              </button>
              
              {/* Search Button */}
              <button
                onClick={searchCafes}
                disabled={loading || !location.trim()}
                className={`px-6 py-4 rounded-2xl font-medium transition-all duration-300 flex items-center gap-2 ${
                  loading || !location.trim()
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 hover:shadow-lg hover:scale-105'
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Searching...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Search
                  </>
                )}
              </button>
            </div>
          </div>
          
          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3">
              <div className="text-red-500 flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* Compact Filters */}
      <div className="flex flex-wrap justify-center gap-2 mt-6 mb-8">
        {[
          { key: 'all', label: 'All', icon: '☕' },
          { key: 'open', label: 'Open', icon: '🟢' },
          { key: 'highly-rated', label: 'Top Rated', icon: '⭐' },
          { key: 'nearby', label: 'Nearby', icon: '📍' },
          { key: 'favorites', label: 'Saved', icon: '❤️' }
        ].map((filter) => (
          <button
            key={filter.key}
            onClick={() => setSelectedFilter(filter.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedFilter === filter.key
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-amber-50 border border-gray-200'
            }`}
          >
            <span className="text-base">{filter.icon}</span>
            <span>{filter.label}</span>
            {filter.key === 'favorites' && favorites.length > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 ml-1">
                {favorites.length}
              </span>
            )}
          </button>
        ))}
      </div>
      </div>


        {/* Horizontal Scrolling Cards */}
        {filteredCafes.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-light text-gray-900">
                Featured Destinations ({filteredCafes.length})
              </h3>
              <div className="flex space-x-2">
                <button 
                  onClick={() => horizontalScrollRef.current?.scrollBy({left: -320, behavior: 'smooth'})}
                  className="p-2 bg-white border border-gray-200 rounded-full hover:border-amber-400 transition-all duration-300"
                >
                  ←
                </button>
                <button 
                  onClick={() => horizontalScrollRef.current?.scrollBy({left: 320, behavior: 'smooth'})}
                  className="p-2 bg-white border border-gray-200 rounded-full hover:border-amber-400 transition-all duration-300"
                >
                  →
                </button>
              </div>
            </div>
            
            <div 
              ref={horizontalScrollRef}
              className="flex overflow-x-auto space-x-6 pb-6 scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredCafes.map((cafe, index) => (
                <div
                  key={cafe.id}
                  className="horizontal-cafe-card flex-shrink-0 w-80 group cursor-pointer"
                >
                  <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full border-2 border-transparent hover:border-amber-200">
                    {/* Enhanced Cafe Image */}
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={cafe.image}
                        alt={cafe.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop&crop=center&auto=format&q=80';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                      
                      {/* Enhanced Badges */}
                      <div className="absolute top-4 left-4 flex flex-col space-y-2">
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                          cafe.openStatus === 'Open' 
                            ? 'bg-green-500/90 text-white' 
                            : 'bg-red-500/90 text-white'
                        }`}>
                          {cafe.openStatus}
                        </div>
                        <div className="px-3 py-1 bg-purple-500/90 text-white rounded-full text-xs font-semibold backdrop-blur-sm">
                          {cafe.specialty}
                        </div>
                      </div>

                      <div className="absolute top-4 right-4 flex flex-col space-y-2">
                        <button
                          onClick={() => toggleFavorite(cafe.id)}
                          className={`w-10 h-10 rounded-full backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 ${
                            favorites.includes(cafe.id)
                              ? 'bg-red-500 text-white'
                              : 'bg-white/20 text-white hover:bg-white/30'
                          }`}
                        >
                          ❤️
                        </button>
                        <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center">
                          <span className="text-amber-500 mr-1">★</span>
                          <span className="text-sm font-semibold">{cafe.rating}</span>
                        </div>
                      </div>

                      {/* Crowd Level Indicator */}
                      <div className="absolute bottom-4 left-4">
                        <div className="bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs">
                          {cafe.crowdLevel}% Busy
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Cafe Info */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-xl font-semibold text-gray-900 group-hover:text-amber-600 transition-colors duration-300 line-clamp-1">
                          {cafe.name}
                        </h4>
                        <span className="text-2xl font-bold text-amber-600 flex-shrink-0">
                          {cafe.price}
                        </span>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                        {cafe.description}
                      </p>
                      
                      <p className="text-gray-500 text-xs mb-4 line-clamp-1">
                        📍 {cafe.address}
                      </p>

                      {/* Enhanced Info Grid */}
                      <div className="grid grid-cols-2 gap-3 mb-4 text-xs text-gray-600">
                        <div className="flex items-center">
                          <span className="mr-2">🕒</span>
                          <span>{cafe.hours}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="mr-2">📶</span>
                          <span>WiFi: {'★'.repeat(cafe.wifiQuality)}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="mr-2">🔊</span>
                          <span>{cafe.noiseLevel}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="mr-2">🔌</span>
                          <span>{cafe.powerOutlets ? 'Outlets' : 'No Outlets'}</span>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {cafe.amenities.slice(0, 4).map((amenity, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded-full font-medium hover:bg-amber-100 transition-colors duration-300"
                          >
                            {amenity}
                          </span>
                        ))}
                        {cafe.amenities.length > 4 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                            +{cafe.amenities.length - 4} more
                          </span>
                        )}
                      </div>

                      {/* Enhanced Bottom Info */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>📍 {cafe.distance}</span>
                          <span>💬 {cafe.reviewCount}</span>
                        </div>
                        <div className="flex space-x-2">
                          <button className="px-3 py-1 bg-amber-100 text-amber-700 rounded-lg text-sm hover:bg-amber-200 transition-colors duration-300">
                            Directions
                          </button>
                          {cafe.website && (
                            <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm hover:bg-blue-200 transition-colors duration-300">
                              Website
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Map and Sidebar Layout */}
        {showMap && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Interactive Map */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-light text-gray-900">Interactive Map</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                      <span>{filteredCafes.length} locations</span>
                    </div>
                  </div>
                  <div
                    ref={mapRef}
                    className="h-96 w-full rounded-2xl overflow-hidden border border-gray-200"
                  ></div>
                </div>
              </div>
            </div>

            {/* Enhanced Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick Stats */}
              <div className="bg-white rounded-3xl shadow-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Discovery Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Found</span>
                    <span className="font-semibold text-amber-600">{cafes.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Open Now</span>
                    <span className="font-semibold text-green-600">
                      {cafes.filter(c => c.openStatus === 'Open').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Highly Rated</span>
                    <span className="font-semibold text-blue-600">
                      {cafes.filter(c => parseFloat(c.rating) >= 4.5).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Favorites</span>
                    <span className="font-semibold text-red-600">{favorites.length}</span>
                  </div>
                </div>
              </div>

              {/* Top Rated */}
              {filteredCafes.length > 0 && (
                <div className="bg-white rounded-3xl shadow-xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Top Rated</h3>
                  <div className="space-y-4 max-h-80 overflow-y-auto custom-scrollbar">
                    {filteredCafes.slice(0, 5).map((cafe, index) => (
                      <div
                        key={cafe.id}
                        className="flex space-x-4 p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl hover:from-amber-50 hover:to-amber-100 transition-all duration-300 cursor-pointer group"
                      >
                        <div className="relative">
                          <img
                            src={cafe.image}
                            alt={cafe.name}
                            className="w-16 h-16 rounded-xl object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute -top-1 -left-1 w-5 h-5 bg-amber-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 truncate group-hover:text-amber-600 transition-colors">
                            {cafe.name}
                          </h4>
                          <div className="flex items-center justify-between mt-1">
                            <div className="flex items-center">
                              <span className="text-amber-500 mr-1">★</span>
                              <span className="text-sm font-medium">{cafe.rating}</span>
                            </div>
                            <span className="text-xs text-gray-500">{cafe.distance}</span>
                          </div>
                          <p className="text-xs text-gray-600 mt-1 truncate">
                            {cafe.specialty} • {cafe.noiseLevel}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-lg font-bold text-amber-600">{cafe.price}</span>
                            <span className={`text-xs ${cafe.openStatus === 'Open' ? 'text-green-600' : 'text-red-600'}`}>
                              {cafe.openStatus}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredCafes.length === 0 && !loading && (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="text-5xl">☕</span>
            </div>
            <h3 className="text-3xl font-light text-gray-900 mb-4">
              {selectedFilter !== 'all' ? 'No cafes match your filter' : 'Start Your Coffee Discovery'}
            </h3>
            <p className="text-xl text-gray-600 max-w-md mx-auto mb-6">
              {selectedFilter !== 'all' 
                ? 'Try adjusting your filters or search in a different area'
                : 'Enter a location to discover amazing coffee destinations'
              }
            </p>
            {selectedFilter !== 'all' && (
              <button
                onClick={() => setSelectedFilter('all')}
                className="px-6 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-colors duration-300"
              >
                Show All Cafes
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default CafeFinder;
