'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail, MapPin, ArrowRight, CheckCircle, TrendingUp, Shield, Globe, Eye, EyeOff } from 'lucide-react'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false)
  const [showTermsConditions, setShowTermsConditions] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">DCI</span>
              </div>
              <span className="text-xl font-bold text-blue-900">PT DIGITAL COMMERCE INDONESIA</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-900 transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-blue-900 transition-colors">About Us</a>
              <a href="#services" className="text-gray-700 hover:text-blue-900 transition-colors">Services</a>
              <a href="#portfolio" className="text-gray-700 hover:text-blue-900 transition-colors">Portfolio</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-900 transition-colors">Contact</a>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 py-2 rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Hubungi Kami
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 bg-white rounded-lg shadow-lg">
              <div className="flex flex-col space-y-4 px-4">
                <a href="#home" className="text-gray-700 hover:text-blue-900 transition-colors">Home</a>
                <a href="#about" className="text-gray-700 hover:text-blue-900 transition-colors">About Us</a>
                <a href="#services" className="text-gray-700 hover:text-blue-900 transition-colors">Services</a>
                <a href="#portfolio" className="text-gray-700 hover:text-blue-900 transition-colors">Portfolio</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-900 transition-colors">Contact</a>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 py-2 rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300"
                >
                  Hubungi Kami
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Solusi Digital Terpercaya untuk
              <span className="block text-yellow-400">Kesuksesan Bisnis Anda</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
              PT DIGITAL COMMERCE INDONESIA - Partner terdepan untuk jual beli produk, 
              layanan internet, dan solusi perdagangan terintegrasi
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                Konsultasi Gratis Sekarang
                <ArrowRight className="inline-block ml-2" size={20} />
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300"
              >
                Pelajari Layanan Kami
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Tentang Kami</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Perusahaan terpercaya dengan pengalaman luas dalam bidang digital commerce dan perdagangan
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-blue-900 mb-6">PT DIGITAL COMMERCE INDONESIA</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Kami adalah perusahaan terkemuka yang bergerak di bidang jual beli produk, 
                  layanan internet, dan perdagangan umum. Dengan pengalaman bertahun-tahun, 
                  kami telah membantu ribuan klien untuk mencapai kesuksesan bisnis mereka.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-yellow-500 mt-1" size={20} />
                    <div>
                      <h4 className="font-semibold text-gray-800">Visi</h4>
                      <p className="text-gray-600">Menjadi leader dalam solusi digital commerce di Indonesia</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-yellow-500 mt-1" size={20} />
                    <div>
                      <h4 className="font-semibold text-gray-800">Misi</h4>
                      <p className="text-gray-600">Memberikan layanan terbaik dengan teknologi terkini</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="text-blue-900" size={32} />
                  </div>
                  <h4 className="font-bold text-2xl text-blue-900 mb-2">500+</h4>
                  <p className="text-gray-600">Proyek Selesai</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="text-blue-900" size={32} />
                  </div>
                  <h4 className="font-bold text-2xl text-blue-900 mb-2">50+</h4>
                  <p className="text-gray-600">Partner Bisnis</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="text-blue-900" size={32} />
                  </div>
                  <h4 className="font-bold text-2xl text-blue-900 mb-2">100%</h4>
                  <p className="text-gray-600">Legal & Sertifikasi</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-blue-900" size={32} />
                  </div>
                  <h4 className="font-bold text-2xl text-blue-900 mb-2">10+</h4>
                  <p className="text-gray-600">Tahun Pengalaman</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Layanan Kami</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Solusi komprehensif untuk kebutuhan digital commerce dan perdagangan Anda
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl flex items-center justify-center mb-6">
                  <Globe className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Penjualan & Pembelian Produk</h3>
                <p className="text-gray-600 mb-6">
                  Platform terintegrasi untuk jual beli produk dengan sistem yang aman, 
                  cepat, dan terpercaya. Mendukung berbagai kategori produk.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="text-yellow-500" size={16} />
                    <span>E-commerce Solutions</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="text-yellow-500" size={16} />
                    <span>Payment Gateway</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="text-yellow-500" size={16} />
                    <span>Logistics Management</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl flex items-center justify-center mb-6">
                  <TrendingUp className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Layanan Internet</h3>
                <p className="text-gray-600 mb-6">
                  Solusi internet berkualitas tinggi untuk mendukung operasional bisnis 
                  dengan kecepatan dan keandalan terbaik.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="text-yellow-500" size={16} />
                    <span>High-Speed Internet</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="text-yellow-500" size={16} />
                    <span>Cloud Services</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="text-yellow-500" size={16} />
                    <span>IT Infrastructure</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Perdagangan Umum</h3>
                <p className="text-gray-600 mb-6">
                  Layanan perdagangan komprehensif untuk berbagai kebutuhan bisnis 
                  dengan sistem yang transparan dan profesional.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="text-yellow-500" size={16} />
                    <span>Trading Solutions</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="text-yellow-500" size={16} />
                    <span>Supply Chain Management</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="text-yellow-500" size={16} />
                    <span>Business Consulting</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-12">
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                Ajukan Penawaran Terbaik
                <ArrowRight className="inline-block ml-2" size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Project Portfolio</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Hasil karya terbaik kami untuk berbagai klien dari berbagai industri
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "E-Commerce Platform",
                  description: "Platform jual beli online dengan fitur lengkap untuk retailer besar",
                  category: "E-Commerce"
                },
                {
                  title: "Internet Service Provider",
                  description: "Solusi internet high-speed untuk area komersial dan industri",
                  category: "Internet Services"
                },
                {
                  title: "Trading Management System",
                  description: "Sistem manajemen perdagangan terintegrasi untuk export-import",
                  category: "Trading"
                },
                {
                  title: "Digital Payment Gateway",
                  description: "Sistem pembayaran digital yang aman dan terpercaya",
                  category: "Fintech"
                },
                {
                  title: "Supply Chain Solution",
                  description: "Optimasi rantai pasok untuk industri manufaktur",
                  category: "Logistics"
                },
                {
                  title: "Business Intelligence",
                  description: "Dashboard analitik untuk monitoring performa bisnis real-time",
                  category: "Analytics"
                }
              ].map((project, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                  <div className="h-48 bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <Globe className="text-white" size={40} />
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-semibold rounded-full mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-blue-900 mb-2">{project.title}</h3>
                    <p className="text-gray-600">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Hubungi Kami</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Siap membantu Anda mewujudkan ide menjadi bisnis yang sukses
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-blue-900 mb-6">Informasi Kontak</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-blue-900" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Alamat</h4>
                      <p className="text-gray-600">
                        Jalan Tanah Abang II No.57 Jakarta Pusat<br />
                        Daerah Khusus Ibukota Jakarta 10160
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="text-blue-900" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Telepon</h4>
                      <p className="text-gray-600">+62 877-7688-9913</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="text-blue-900" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Email</h4>
                      <p className="text-gray-600">info@digitalcommerceindonesia.com</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl text-white">
                  <h4 className="text-xl font-bold mb-2">Jadikan Ide Anda Menjadi Sebuah Bisnis</h4>
                  <p className="mb-4">Konsultasikan kebutuhan bisnis Anda dengan tim ahli kami secara gratis.</p>
                  <button className="bg-white text-blue-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                    Mulai Konsultasi
                  </button>
                </div>
              </div>

              <div>
                <form className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Nama Lengkap</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan nama lengkap Anda"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan email Anda"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Subjek</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan subjek pesan"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Pesan</label>
                    <textarea 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent h-32"
                      placeholder="Jelaskan kebutuhan Anda"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-900 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-800 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Kirim Pesan
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center">
                  <span className="text-blue-900 font-bold text-xl">DCI</span>
                </div>
                <span className="text-xl font-bold">PT DIGITAL COMMERCE INDONESIA</span>
              </div>
              <p className="text-blue-200">
                Partner terpercaya untuk solusi digital commerce dan perdagangan terintegrasi.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Layanan</h4>
              <ul className="space-y-2 text-blue-200">
                <li>Penjualan & Pembelian Produk</li>
                <li>Layanan Internet</li>
                <li>Perdagangan Umum</li>
                <li>Konsultasi Bisnis</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-blue-200">
                <li>Tentang Kami</li>
                <li>Portfolio</li>
                <li>Karir</li>
                <li>Blog</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Kontak</h4>
              <ul className="space-y-2 text-blue-200">
                <li>Jalan Tanah Abang II No.57</li>
                <li>Jakarta Pusat 10160</li>
                <li>+62 877-7688-9913</li>
                <li>info@digitalcommerceindonesia.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex space-x-6">
                <button 
                  onClick={() => setShowPrivacyPolicy(true)}
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
                <button 
                  onClick={() => setShowTermsConditions(true)}
                  className="text-blue-200 hover:text-white transition-colors"
                >
                  Terms & Conditions
                </button>
              </div>
              <p className="text-blue-200">&copy; 2024 PT DIGITAL COMMERCE INDONESIA. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      {showPrivacyPolicy && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
              <h2 className="text-3xl font-bold text-blue-900">Privacy Policy</h2>
              <button 
                onClick={() => setShowPrivacyPolicy(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Kebijakan Privasi PT DIGITAL COMMERCE INDONESIA</h3>
                <p className="text-gray-600 leading-relaxed">
                  Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">1. Informasi yang Kami Kumpulkan</h4>
                <p className="text-gray-600 mb-3">
                  Kami dapat mengumpulkan informasi pribadi Anda ketika Anda:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Mengunjungi website kami</li>
                  <li>Mengisi formulir kontak</li>
                  <li>Menggunakan layanan kami</li>
                  <li>Berkomunikasi dengan kami melalui email atau telepon</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">2. Penggunaan Informasi</h4>
                <p className="text-gray-600 mb-3">
                  Informasi yang kami kumpulkan digunakan untuk:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Menyediakan layanan yang Anda minta</li>
                  <li>Memproses transaksi dan pembayaran</li>
                  <li>Menghubungi Anda mengenai layanan kami</li>
                  <li>Meningkatkan kualitas layanan kami</li>
                  <li>Memenuhi kewajiban hukum dan peraturan</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">3. Perlindungan Data (GDPR Compliance)</h4>
                <p className="text-gray-600 mb-3">
                  Sebagai bagian dari komitmen kami terhadap perlindungan data pribadi, kami mematuhi 
                  General Data Protection Regulation (GDPR) dan peraturan perlindungan data lainnya.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Hak untuk akses data pribadi Anda</li>
                  <li>Hak untuk memperbaiki data yang tidak akurat</li>
                  <li>Hak untuk menghapus data pribadi Anda</li>
                  <li>Hak untuk membatasi pemrosesan data</li>
                  <li>Hak untuk memindahkan data Anda</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">4. Keamanan Data</h4>
                <p className="text-gray-600">
                  Kami menerapkan langkah-langkah keamanan yang wajar untuk melindungi informasi pribadi 
                  Anda dari akses tidak sah, perubahan, penghancuran, atau pengungkapan.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">5. Cookies</h4>
                <p className="text-gray-600">
                  Website kami menggunakan cookies untuk meningkatkan pengalaman pengguna. Anda dapat 
                  menonaktifkan cookies melalui pengaturan browser Anda.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">6. Kontak Kami</h4>
                <p className="text-gray-600">
                  Jika Anda memiliki pertanyaan tentang kebijakan privasi kami, silakan hubungi:
                </p>
                <p className="text-gray-600">
                  Email: privacy@digitalcommerceindonesia.com<br />
                  Telepon: +62 877-7688-9913
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Terms & Conditions Modal */}
      {showTermsConditions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
              <h2 className="text-3xl font-bold text-blue-900">Terms & Conditions</h2>
              <button 
                onClick={() => setShowTermsConditions(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Syarat dan Ketentuan PT DIGITAL COMMERCE INDONESIA</h3>
                <p className="text-gray-600 leading-relaxed">
                  Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">1. Penerimaan Syarat</h4>
                <p className="text-gray-600">
                  Dengan mengakses dan menggunakan website PT DIGITAL COMMERCE INDONESIA, Anda menerima 
                  dan setuju untuk terikat oleh syarat dan ketentuan ini.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">2. Deskripsi Layanan</h4>
                <p className="text-gray-600 mb-3">
                  PT DIGITAL COMMERCE INDONESIA menyediakan layanan:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Penjualan dan pembelian produk</li>
                  <li>Layanan internet dan IT infrastructure</li>
                  <li>Solusi perdagangan umum</li>
                  <li>Konsultasi bisnis</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">3. Hak dan Kewajiban Pengguna</h4>
                <div className="space-y-3">
                  <div>
                    <h5 className="font-semibold text-gray-800">Hak Pengguna:</h5>
                    <ul className="list-disc list-inside text-gray-600 space-y-1 mt-2">
                      <li>Mengakses layanan sesuai ketentuan</li>
                      <li>Memperoleh informasi yang akurat</li>
                      <li>Mendapatkan dukungan teknis</li>
                      <li>Privasi data terjamin</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">Kewajiban Pengguna:</h5>
                    <ul className="list-disc list-inside text-gray-600 space-y-1 mt-2">
                      <li>Memberikan informasi yang benar</li>
                      <li>Tidak melakukan penipuan</li>
                      <li>Mematuhi hukum yang berlaku</li>
                      <li>Tidak merusak reputasi perusahaan</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">4. Hak dan Kewajiban Perusahaan</h4>
                <div className="space-y-3">
                  <div>
                    <h5 className="font-semibold text-gray-800">Hak Perusahaan:</h5>
                    <ul className="list-disc list-inside text-gray-600 space-y-1 mt-2">
                      <li>Menyediakan layanan terbaik</li>
                      <li>Mengubah syarat dan ketentuan</li>
                      <li>Membatasi akses pelanggar</li>
                      <li>Menghentikan layanan jika perlu</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">Kewajiban Perusahaan:</h5>
                    <ul className="list-disc list-inside text-gray-600 space-y-1 mt-2">
                      <li>Menjaga kerahasiaan data</li>
                      <li>Memberikan layanan yang berkualitas</li>
                      <li>Memproses keluhan dengan cepat</li>
                      <li>Mematuhi peraturan yang berlaku</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">5. Pembayaran dan Transaksi</h4>
                <p className="text-gray-600 mb-3">
                  Semua transaksi pembayaran harus dilakukan melalui metode yang disediakan oleh perusahaan. 
                  Perusahaan tidak bertanggung jawab atas transaksi di luar sistem resmi.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">6. Kekayaan Intelektual</h4>
                <p className="text-gray-600">
                  Semua konten, materi, dan merek dagang di website ini adalah milik PT DIGITAL COMMERCE INDONESIA 
                  dan dilindungi oleh hukum kekayaan intelektual.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">7. Pembatasan Tanggung Jawab</h4>
                <p className="text-gray-600">
                  Perusahaan tidak bertanggung jawab atas kerugian langsung atau tidak langsung yang 
                  timbul dari penggunaan layanan kami.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">8. Perubahan Syarat dan Ketentuan</h4>
                <p className="text-gray-600">
                  Perusahaan berhak mengubah syarat dan ketentuan ini sewaktu-waktu. Perubahan akan 
                  diberitahukan melalui website atau email.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">9. Hukum yang Berlaku</h4>
                <p className="text-gray-600">
                  Syarat dan ketentuan ini diatur oleh hukum Republik Indonesia. Setiap sengketa akan 
                  diselesaikan melalui peradilan yang berwenang di Jakarta.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">10. Kontak Kami</h4>
                <p className="text-gray-600">
                  Untuk pertanyaan mengenai syarat dan ketentuan ini, silakan hubungi:
                </p>
                <p className="text-gray-600">
                  Email: legal@digitalcommerceindonesia.com<br />
                  Telepon: +62 877-7688-9913
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}