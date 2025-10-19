import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Users, 
  Star, 
  Play, 
  ChevronDown, 
  ChevronUp, 
  Calendar, 
  Home, 
  Info, 
  Camera, 
  MessageCircle,
  Mountain,
  Waves,
  Tent,
  Coffee,
  Gamepad2,
  Building,
  Clock
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [openRoom, setOpenRoom] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleRoom = (room) => {
    setOpenRoom(openRoom === room ? null : room);
  };

  const facilities = [
    {
      name: "Arjuna Superior Room",
      capacity: "2 Orang",
      price: "Rp 500.000 - 600.000",
      facilities: [
        "Ruang Tamu",
        "2 Kamar Tidur",
        "Smart TV",
        "1 Kamar Mandi",
        "Wifi",
        "Air Panas Alami"
      ],
      icon: <Home className="h-6 w-6" />
    },
    {
      name: "Arjuna Delux Room",
      capacity: "3 Orang",
      price: "Rp 600.000 - 800.000",
      facilities: [
        "Ruang Tamu",
        "2 Kamar Tidur",
        "Smart TV",
        "1 Kamar Mandi",
        "Wifi",
        "Air Panas Alami",
        "Kamar Tidur Tambahan"
      ],
      icon: <Building className="h-6 w-6" />
    },
    {
      name: "Lakmana Junior Room",
      capacity: "8-10 Orang",
      price: "Rp 1.200.000 - 1.500.000",
      facilities: [
        "2 Kamar Tidur & 2 Kamar Mandi",
        "Ruang Tamu",
        "Smart TV",
        "Wifi",
        "Dispenser & Galon",
        "Free Tiket Masuk",
        "Area Santai"
      ],
      icon: <Users className="h-6 w-6" />
    },
    {
      name: "Srikandi Junior Sweet",
      capacity: "8-10 Orang",
      price: "Rp 1.500.000 - 2.000.000",
      facilities: [
        "2 Kamar Tidur & 1 Kamar Mandi",
        "Ruang Tamu",
        "Smart TV",
        "Wifi",
        "Dispenser & Galon",
        "Mini Kitchen",
        "Free Tiket Masuk",
        "Area Masak"
      ],
      icon: <Coffee className="h-6 w-6" />
    },
    {
      name: "Bahtera Sweet",
      capacity: "12-15 Orang",
      price: "Rp 2.000.000 - 3.000.000",
      facilities: [
        "2 Kamar Tidur & 2 Kamar Mandi",
        "Ruang Tengah",
        "Smart TV",
        "Wifi",
        "Dispenser & Galon",
        "Mini Kitchen",
        "Free Tiket Masuk",
        "Area Keluarga"
      ],
      icon: <Mountain className="h-6 w-6" />
    },
    {
      name: "Bahtera Presidential Sweet",
      capacity: "20-25 Orang",
      price: "Rp 4.000.000 - 6.000.000",
      facilities: [
        "3 Kamar Tidur & 2 Kamar Mandi",
        "Ruang Tengah",
        "Kamar Berendam",
        "Smart TV",
        "Wifi",
        "Dispenser & Galon",
        "Mini Kitchen",
        "Free Tiket Masuk",
        "Area Private"
      ],
      icon: <Waves className="h-6 w-6" />
    },
    {
      name: "Pandawa Presidential Sweet",
      capacity: "30 Orang",
      price: "Rp 6.000.000 - 8.000.000",
      facilities: [
        "4 Kamar Tidur & 5 Kamar Mandi",
        "Ruang Tengah",
        "Smart TV & Wifi",
        "Private Pool",
        "Mini Playground",
        "Bath up",
        "Kulkas",
        "Free Tiket Masuk",
        "Area Eksklusif"
      ],
      icon: <Tent className="h-6 w-6" />
    }
  ];

  const galleryImages = [
    {
      src: "https://placehold.co/600x400/8B4513/FFFFFF?text=Air+Panas+Alami",
      alt: "Air Panas Alami"
    },
    {
      src: "https://placehold.co/600x400/228B22/FFFFFF?text=Villa+Eksklusif",
      alt: "Villa Eksklusif"
    },
    {
      src: "https://placehold.co/600x400/4682B4/FFFFFF?text=Kolam+Air+Panas",
      alt: "Kolam Air Panas"
    },
    {
      src: "https://placehold.co/600x400/20B2AA/FFFFFF?text=Kamar+Villa",
      alt: "Kamar Villa"
    },
    {
      src: "https://placehold.co/600x400/FF6347/FFFFFF?text=Camping+Area",
      alt: "Camping Area"
    },
    {
      src: "https://placehold.co/600x400/DAA520/FFFFFF?text=Foodcourt",
      alt: "Foodcourt"
    },
    {
      src: "https://placehold.co/600x400/9370DB/FFFFFF?text=Jacuzzi+Outdoor",
      alt: "Jacuzzi Outdoor"
    },
    {
      src: "https://placehold.co/600x400/32CD32/FFFFFF?text=Mini+Soccer",
      alt: "Mini Soccer"
    }
  ];

  const stats = [
    { number: "500+", label: "Kunjungan Harian", icon: <Users className="h-8 w-8" /> },
    { number: "20+", label: "Villa Tersedia", icon: <Home className="h-8 w-8" /> },
    { number: "10+", label: "Fasilitas", icon: <Star className="h-8 w-8" /> },
    { number: "4.8/5", label: "Rating Pelanggan", icon: <Star className="h-8 w-8" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
                  <Waves className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-emerald-800">Carita Alam</h1>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'home', label: 'Beranda', icon: <Home className="h-4 w-4" /> },
                { id: 'about', label: 'Tentang Kami', icon: <Info className="h-4 w-4" /> },
                { id: 'facilities', label: 'Fasilitas & Harga', icon: <Building className="h-4 w-4" /> },
                { id: 'reservation', label: 'Reservasi', icon: <MessageCircle className="h-4 w-4" /> },
                { id: 'gallery', label: 'Galeri', icon: <Camera className="h-4 w-4" /> },
                { id: 'contact', label: 'Kontak', icon: <Phone className="h-4 w-4" /> }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${
                    activeSection === item.id 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Video Background */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-emerald-900/40 z-10"></div>
        <video
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4" type="video/mp4" />
        </video>
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">
              Carita Alam
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light">
              Wisata Air Panas Alami di Pengalengan, Bandung
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection('facilities')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 flex items-center"
              >
                <Play className="mr-2 h-5 w-5" />
                Lihat Fasilitas
              </button>
              <button
                onClick={() => scrollToSection('reservation')}
                className="border-2 border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105"
              >
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4 text-emerald-600">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-emerald-800 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tentang Carita Alam</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Destinasi wisata alam terbaik di Bandung dengan fasilitas permandian air panas alami, 
              villa eksklusif, dan berbagai aktivitas rekreasi untuk keluarga.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://placehold.co/600x400/8B4513/FFFFFF?text=Carita+Alam+View"
                alt="Carita Alam"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900">
                Pengalaman Wisata yang Tak Terlupakan
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Carita Alam Pengalengan menawarkan suasana tenang dan sejuk di tengah alam pegunungan, 
                dengan air panas alami yang menyegarkan dan fasilitas lengkap untuk liburan keluarga, 
                gathering organisasi, atau acara perusahaan.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-700">Air Panas Alami</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-700">Villa Eksklusif</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-700">Fasilitas Lengkap</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-700">Lingkungan Asri</span>
                </div>
              </div>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl mt-6">
                <div className="flex items-center space-x-3">
                  <Star className="h-6 w-6 text-yellow-400 fill-current" />
                  <span className="font-semibold">4.8/5 Rating Pelanggan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities & Pricing Section */}
      <section id="facilities" className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Fasilitas & Harga</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pilihan fasilitas lengkap untuk berbagai kebutuhan liburan dan acara Anda
            </p>
          </div>

          {/* Ticket Prices */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Harga Tiket Masuk</h3>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center border-2 border-emerald-200 hover:border-emerald-400 transition-all transform hover:scale-105">
                <Calendar className="h-8 w-8 text-emerald-600 mx-auto mb-4" />
                <h4 className="font-semibold text-lg mb-2">Weekend & High Season</h4>
                <p className="text-3xl font-bold text-emerald-600 mb-2">Rp 35.000</p>
                <p className="text-gray-600">Dewasa</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center border-2 border-blue-200 hover:border-blue-400 transition-all transform hover:scale-105">
                <Clock className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold text-lg mb-2">Weekday & Non-High Season</h4>
                <p className="text-3xl font-bold text-blue-600 mb-2">Rp 30.000</p>
                <p className="text-gray-600">Dewasa</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center border-2 border-purple-200 hover:border-purple-400 transition-all transform hover:scale-105">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-4" />
                <h4 className="font-semibold text-lg mb-2">Anak-anak</h4>
                <p className="text-3xl font-bold text-purple-600 mb-2">Rp 20.000</p>
                <p className="text-gray-600">Semua Waktu</p>
              </div>
            </div>
          </div>

          {/* Villa & Resort */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Villa & Resort</h3>
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 rounded-2xl text-center text-white">
              <h4 className="font-semibold text-xl mb-2">Harga: Rp 500.000 - 8.000.000</h4>
              <p className="text-emerald-100">Kapasitas: 2 - 30 Orang</p>
            </div>
          </div>

          {/* Room Details */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Daftar Kamar</h3>
            <div className="space-y-4">
              {facilities.map((facility, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all">
                  <div
                    className="p-6 cursor-pointer flex justify-between items-center hover:bg-gray-50 transition-colors"
                    onClick={() => toggleRoom(index)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-emerald-600">
                        {facility.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-900">{facility.name}</h4>
                        <p className="text-gray-600">{facility.capacity} • {facility.price}</p>
                      </div>
                    </div>
                    {openRoom === index ? <ChevronUp className="h-6 w-6 text-emerald-600" /> : <ChevronDown className="h-6 w-6 text-emerald-600" />}
                  </div>
                  {openRoom === index && (
                    <div className="px-6 pb-6 bg-gray-50">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-semibold mb-3 text-gray-900">Fasilitas:</h5>
                          <ul className="space-y-2">
                            {facility.facilities.map((item, idx) => (
                              <li key={idx} className="flex items-center text-gray-700">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Additional Facilities */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <Waves className="h-8 w-8 text-emerald-600 mb-4" />
              <h4 className="font-bold text-lg mb-2">Private Hot Spring</h4>
              <p className="text-emerald-600 font-semibold">Rp 200.000 (Weekdays)</p>
              <p className="text-emerald-600 font-semibold">Rp 250.000 (Weekend)</p>
              <p className="text-gray-600 mt-2">Untuk 4 Orang</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <Tent className="h-8 w-8 text-blue-600 mb-4" />
              <h4 className="font-bold text-lg mb-2">Harga Gazebo</h4>
              <p className="text-emerald-600 font-semibold">Rp 40.000 - 300.000</p>
              <p className="text-gray-600 mt-2">Berdasarkan ukuran dan lokasi</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <Coffee className="h-8 w-8 text-amber-600 mb-4" />
              <h4 className="font-bold text-lg mb-2">Foodcourt</h4>
              <p className="text-gray-600">Makanan lokal dan internasional</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <Users className="h-8 w-8 text-purple-600 mb-4" />
              <h4 className="font-bold text-lg mb-2">Aula Rombongan</h4>
              <p className="text-emerald-600 font-semibold">Rp 300.000 - 700.000</p>
              <p className="text-gray-600 mt-2">Kapasitas 30 - 70 Orang</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <Waves className="h-8 w-8 text-cyan-600 mb-4" />
              <h4 className="font-bold text-lg mb-2">Jacuzzi Outdoor</h4>
              <p className="text-emerald-600 font-semibold">Rp 50.000/Orang</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <Gamepad2 className="h-8 w-8 text-red-600 mb-4" />
              <h4 className="font-bold text-lg mb-2">Mini Soccer</h4>
              <p className="text-emerald-600 font-semibold">Rp 1.000.000</p>
              <p className="text-gray-600 mt-2">+ Free Tiket Masuk</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reservation" className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Reservasi Sekarang</h2>
          <p className="text-xl text-emerald-100 mb-12 text-lg">
            Klik tombol di bawah untuk langsung terhubung ke admin via WhatsApp
          </p>
          <a
            href="https://wa.me/6281223685077?text=Halo%20saya%20ingin%20reservasi%20di%20Carita%20Alam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-emerald-600 px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl"
          >
            <Phone className="mr-3 h-6 w-6" />
            Hubungi Admin via WhatsApp
          </a>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Galeri Foto</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">
              Kenyamanan dan keindahan Carita Alam dalam setiap sudutnya
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold text-sm">{image.alt}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Kontak & Alamat</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">
              Temukan kami di lokasi terbaik di Pengalengan, Bandung
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Informasi Kontak</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <MapPin className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Alamat Lengkap:</p>
                    <p className="text-gray-600">
                      RJ66+HQ3, Jl. Raya Kertamanah, Margamukti, Kec. Pangalengan, 
                      Kabupaten Bandung, Jawa Barat 40378
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <Phone className="h-6 w-6 text-emerald-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">WhatsApp:</p>
                    <p className="text-gray-600">081223685077</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <Mail className="h-6 w-6 text-emerald-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Email:</p>
                    <p className="text-gray-600">caritaalambdg@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Lokasi</h3>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.020896072287!2d107.70608!3d-7.10608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dc2449613072b1b%3A0x724996158141540!2sCarita%20Alam!5e0!3m2!1sid!2sid!4v1690000000000"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
                <Waves className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold">Carita Alam</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Wisata Air Panas Alami di Pengalengan, Bandung
            </p>
            <p className="text-gray-500">
              &copy; 2025 Carita Alam Pengalengan. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;