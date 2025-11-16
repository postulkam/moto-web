import {useState} from "react";
import {
  Phone,
  Mail,
  MapPin,
  Wrench,
  Settings,
  CheckCircle,
  Menu,
  X,
} from "lucide-react";
import {Button} from "./components/ui/button";
import {Card, CardContent} from "./components/ui/card";
import mechanicImg from "./assets/mechanic.png";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const services = [
    {
      icon: <Wrench className="h-8 w-8"/>,
      title: "Opravy motocyklů",
      description:
        "Komplexní opravy všech typů motocyklů a skútrů",
    },
    {
      icon: <Settings className="h-8 w-8"/>,
      title: "Servis a údržba",
      description:
        "Pravidelný servis, výměna oleje a kompletní opravy motorů.",
    },
    {
      icon: <CheckCircle className="h-8 w-8"/>,
      title: "STK",
      description:
        "Provádíme přípravu na STK a její následné provedení",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b-2 border-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="text-2xl font-bold text-amber-700">
                M+M
              </div>
              <div className="text-gray-700">MOTOSERVIS</div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a
                href="#home"
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                Domů
              </a>
              <a
                href="#services"
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                Služby
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                O nás
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                Kontakt
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-amber-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6"/>
              ) : (
                <Menu className="h-6 w-6"/>
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden pb-4">
              <div className="flex flex-col space-y-2">
                <a
                  href="#home"
                  className="text-gray-700 hover:text-amber-700 py-2"
                >
                  Domů
                </a>
                <a
                  href="#services"
                  className="text-gray-700 hover:text-amber-700 py-2"
                >
                  Služby
                </a>
                <a
                  href="#about"
                  className="text-gray-700 hover:text-amber-700 py-2"
                >
                  O nás
                </a>
                <a
                  href="#contact"
                  className="text-gray-700 hover:text-amber-700 py-2"
                >
                  Kontakt
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-gradient-to-br from-slate-900 via-gray-900 to-amber-900 py-20 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6">
                <span className="block text-white text-4xl lg:text-5xl">
                  M+M MOTOSERVIS
                </span>
                <span className="block text-orange-400 text-2xl lg:text-3xl">
                  VRŠOVICE
                </span>
              </h1>
              <p className="text-gray-300 mb-8 max-w-lg text-lg">
                Profesionální servis motocyklů a skútrů ve
                Vršovicích. Garantujeme kvalitní opravy, rychlý
                servis a odborný přístup k vašemu vozidlu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-amber-600 hover:bg-amber-700 text-white border-none"
                >
                  <Phone className="mr-2 h-5 w-5"/>
                  <a href="tel:+420722034651">Zavolat: +420 722 034 651</a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white"
                >
                  <Mail className="mr-2 h-5 w-5"/>
                  <a href="mailto:info@moto-vrsovice.cz">info@moto-vrsovice.cz</a>
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-amber-600 to-orange-500 blur-lg opacity-30 -m-4"></div>
                <img
                  src={mechanicImg}
                  alt="Motorcycle Mechanic at Work"
                  className="max-w-full h-auto shadow-2xl relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-20 bg-gradient-to-b from-white to-orange-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="relative inline-block">
              <h2 className="mb-4 text-gray-900 text-4xl lg:text-5xl font-bold relative z-10">
                Naše služby
              </h2>
              <div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 to-orange-500 rounded-full"></div>
              <div
                className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full"></div>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto mt-6">
              Poskytujeme kompletní servis pro vaše motocykly a
              skútry. Naše zkušenosti a moderní vybavení
              zaručují kvalitně odvedenou práci.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-xl transition-all duration-300 border-t-4 border-amber-600 hover:-translate-y-1"
              >
                <CardContent className="pt-6">
                  <div
                    className="text-amber-700 mb-4 flex justify-center bg-amber-50 rounded-full w-16 h-16 items-center mx-auto">
                    {service.icon}
                  </div>
                  <h3 className="mb-3 text-gray-900">
                    <b>{service.title}</b>
                  </h3>
                  <p className="text-gray-600">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 bg-gradient-to-br from-gray-50 to-amber-50"
      >

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="relative inline-block">
              <h2 className="mb-4 text-gray-900 text-4xl lg:text-5xl font-bold relative z-10">
                O našem servisu
              </h2>
              <div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 to-orange-500 rounded-full"></div>
              <div
                className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full"></div>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto mt-6">
              M+M Motoservis ve Vršovicích je rodinný podnik
              zaměřený na kvalitní opravy a servis motocyklů
              všech značek. Naši technici mají dlouholeté
              zkušenosti.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-3">
              <CheckCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5"/>
              <span className="text-gray-700">
                    Více než 10 let zkušeností
                  </span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <CheckCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5"/>
              <span className="text-gray-700">
                    Servis všech značek motocyklů
                  </span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <CheckCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5"/>
              <span className="text-gray-700">
                    Rychlé a spolehlivé opravy
                  </span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="relative inline-block mb-6">
              <h2 className="text-gray-900 text-4xl lg:text-5xl font-bold relative z-10">
                Kontakt
              </h2>
              <div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 to-orange-500 rounded-full"></div>
              <div
                className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8 ">
              <Card className="p-6 border-l-4 border-amber-600 hover:shadow-lg transition-shadow lg:h-[300px]">
                <CardContent className="pt-6">
                  <h3 className="mb-4 text-amber-700 font-bold">
                    Kontaktní údaje
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-amber-600"/>
                        <span className="font-medium">
                          Daniel Moša
                        </span>
                      </div>
                      <div className="ml-8 text-gray-700">
                        <a href="tel:+420722034651">+420 722 034 651</a>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-amber-600"/>
                      <a href="mailto:info@moto-vrsovice.cz">info@moto-vrsovice.cz</a>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-amber-600"/>
                      <span>
                        Vršovice 3, 747 61 (okr. Opava)
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div>
              <Card className="h-full shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="[&:last-child]:pb-0 p-0 h-full">
                  <div className="w-full h-80 md:h-96 lg:h-[300px]">
                    <iframe
                      className="w-full h-full rounded-lg"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1946.8493521438893!2d17.935309518313503!3d49.88553102140688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4713d979bd6688a9%3A0xb9c4b051a6d5bfd3!2sM%2BM%20motoservis!5e0!3m2!1scs!2scz!4v1763324683979!5m2!1scs!2scz"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900 text-white py-12 border-t-4 border-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-4">
              <span className="text-xl font-bold text-orange-400">
                M+M MOTOSERVIS
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Profesionální servis motocyklů a skůtrů ve Vršovicích u Opavy
            </p>
            <div className="mt-6 pt-6 border-t border-gray-800 text-gray-500">
              <p>
                &copy; 2025 M+M Motoservis. Všechna práva
                vyhrazena.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}