import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PhoneCall, MessageCircle, MapPin, Calendar, CheckCircle2, Navigation, Star, ArrowRight } from "lucide-react";

function TypingText({ text, className }: { text: string; className?: string }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 80);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className={className}>
      {displayed}
      {!done && (
        <span className="inline-block w-[3px] h-[0.85em] ml-1 align-middle bg-primary animate-pulse rounded-sm" />
      )}
    </span>
  );
}

const WHATSAPP_LINK = "https://wa.me/919014794987?text=Hi%20Brundha%20Travels%2C%20I%20want%20to%20book%20a%20trip!";
const PHONE_NUMBER = "9014794987";
const PHONE_LINK = `tel:${PHONE_NUMBER}`;

function waLink(msg: string) {
  return `https://wa.me/919014794987?text=${encodeURIComponent(msg)}`;
}

const PACKAGES = [
  {
    id: "yadagiri-gutta",
    title: "Yadagiri Gutta",
    type: "Pilgrimage",
    tagline: "1 Day Temple Tour",
    image: "/images/yadagirigutta.png",
    description: "Experience divine blessings at the abode of Lord Narasimha Swamy.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Yadagiri Gutta. Please share the package details.")
  },
  {
    id: "goa",
    title: "Goa",
    type: "Beach & Nightlife",
    tagline: "3 Days / 2 Nights",
    image: "/images/goa.png",
    description: "Sun, sand, and unforgettable memories on the beaches of Goa.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Goa. Please share the package details.")
  },
  {
    id: "kerala",
    title: "Kerala",
    type: "Backwaters & Nature",
    tagline: "4 Days / 3 Nights",
    image: "/images/kerala.png",
    description: "Tranquil backwaters, lush green landscapes, and true serenity.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Kerala. Please share the package details.")
  },
  {
    id: "karnataka",
    title: "Karnataka",
    type: "Heritage & Nature",
    tagline: "5 Days / 4 Nights",
    image: "/images/karnataka.png",
    description: "Explore the royal Mysore Palace, majestic Hampi, and lush Coorg.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Karnataka. Please share the package details.")
  },
  {
    id: "tirupathi",
    title: "Tirupathi",
    type: "Pilgrimage",
    tagline: "2 Days / 1 Night",
    image: "/images/tirupathi.png",
    description: "A profound spiritual journey to seek the blessings of Lord Venkateswara.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Tirupathi. Please share the package details.")
  },
  {
    id: "delhi",
    title: "Delhi",
    type: "Heritage",
    tagline: "4 Days / 3 Nights",
    image: "/images/delhi.png",
    description: "Walk through the corridors of history and grand monuments.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Delhi. Please share the package details.")
  },
  {
    id: "tamil-nadu",
    title: "Tamil Nadu",
    type: "Temples & Hills",
    tagline: "5 Days / 4 Nights",
    image: "/images/tamilnadu.png",
    description: "Marvelous temples of Chennai to the misty hills of Ooty.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Tamil Nadu. Please share the package details.")
  },
  {
    id: "shirdi",
    title: "Shirdi",
    type: "Pilgrimage",
    tagline: "3 Days / 2 Nights",
    image: "/images/shirdi.png",
    description: "Find peace and solace at the holy shrine of Sai Baba.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Shirdi. Please share the package details.")
  },
  {
    id: "mumbai",
    title: "Mumbai",
    type: "City Exploration",
    tagline: "3 Days / 2 Nights",
    image: "/images/mumbai.png",
    description: "The city of dreams, Marine Drive, and vibrant culture.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Mumbai. Please share the package details.")
  },
  {
    id: "vizag",
    title: "Vizag",
    type: "Beach & Nature",
    tagline: "3 Days / 2 Nights",
    image: "/images/vizag.png",
    description: "Pristine beaches, rolling hills, and the beauty of Araku Valley.",
    whatsapp: waLink("Hi Brundha Travels, I want to book a trip to Vizag. Please share the package details.")
  }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Navigation className="h-8 w-8 text-primary" />
            <span className="font-serif text-2xl font-bold text-secondary">Brundha Travels</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#destinations" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Destinations</a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About Us</a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <a href={PHONE_LINK} className="hidden lg:flex items-center gap-2 text-sm font-bold text-secondary hover:text-primary transition-colors">
              <PhoneCall className="h-4 w-4" />
              <span>{PHONE_NUMBER}</span>
            </a>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/20">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Book Now
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/temple-hero.png" 
            alt="Magnificent South Indian Temple" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-6xl lg:text-8xl xl:text-9xl font-bold font-serif text-secondary leading-none mb-6 tracking-tight">
              <TypingText text="Brundha Travels" />
            </h1>
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
              <Star className="mr-2 h-4 w-4 fill-primary" />
              Hyderabad's Most Trusted Travel Partner
            </div>
            <p className="text-3xl lg:text-4xl font-semibold font-serif text-secondary leading-tight mb-6">
              Journeys Crafted with <span className="text-primary italic">Warmth</span> & Care.
            </p>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Experience the joy of travel without the stress of planning. From serene backwaters to divine pilgrimages, we arrange every detail so you can focus on the memories.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg h-14 px-8 rounded-full shadow-xl shadow-primary/30">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Plan Your Trip on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 rounded-full border-secondary/20 text-secondary hover:bg-secondary/5 text-lg">
                <a href="#destinations">
                  Explore Destinations <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>Family Friendly</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>Custom Packages</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-16 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1">
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                <Navigation className="mr-2 h-4 w-4" />
                Our Fleet
              </div>
              <h2 className="text-4xl font-bold font-serif text-secondary mb-4 leading-tight">
                Travel in Comfort &amp; Style
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We use well-maintained Ertiga MPVs — spacious, air-conditioned, and perfect for family and group tours. Our experienced drivers ensure you reach every destination safely and on time.
              </p>
              <ul className="space-y-3 mb-8">
                {["Spacious 7-seater Ertiga MPV", "AC with comfortable seating", "Experienced &amp; licensed drivers", "Available for all tour packages"].map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-secondary font-medium">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span dangerouslySetInnerHTML={{ __html: feat }} />
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg shadow-primary/20">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Book a Vehicle
                </a>
              </Button>
            </div>
            <div className="flex-1 w-full">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/ertiga-car.png"
                  alt="Ertiga MPV - Our Travel Vehicle"
                  className="w-full h-auto object-cover"
                  data-testid="img-ertiga-car"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-secondary/80 to-transparent p-6">
                  <p className="text-white font-bold text-xl font-serif">Maruti Suzuki Ertiga</p>
                  <p className="text-white/80 text-sm">7-Seater AC MPV — Our Signature Ride</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section id="destinations" className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold font-serif text-secondary mb-4">Popular Departures from Hyderabad</h2>
            <p className="text-lg text-muted-foreground">
              Whether you seek spiritual awakening, a relaxing beach getaway, or a journey through history, we have the perfect itinerary waiting for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {PACKAGES.map((pkg) => (
              <Card key={pkg.id} className="overflow-hidden border-border hover:shadow-2xl transition-all duration-300 group rounded-2xl">
                <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                  <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-background/95 backdrop-blur text-secondary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {pkg.type}
                    </span>
                  </div>
                </div>
                <CardHeader className="p-6 pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="font-serif text-2xl text-secondary">{pkg.title}</CardTitle>
                  </div>
                  <CardDescription className="flex items-center text-primary font-medium text-sm">
                    <Calendar className="mr-1 h-4 w-4" />
                    {pkg.tagline}
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {pkg.description}
                  </p>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                  <Button asChild className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-xl">
                    <a href={pkg.whatsapp} target="_blank" rel="noopener noreferrer" data-testid={`btn-book-${pkg.id}`}>
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Book {pkg.title} Package
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="/images/about.png" 
                  alt="South Indian Hospitality" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl z-0"></div>
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-secondary/10 rounded-full blur-3xl z-0"></div>
            </div>
            
            <div>
              <h2 className="text-4xl font-bold font-serif text-secondary mb-6">Travel like you're with a local friend.</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                At Brundha Travels and Places, we believe a vacation shouldn't feel like a transaction. Based right here in Hyderabad, we curate experiences with the warmth of genuine hospitality. From the moment you board to the moment you return, you are our guest.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Star className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-secondary mb-2">Curated With Care</h3>
                    <p className="text-muted-foreground">Every itinerary is hand-picked. We only recommend places we trust and experiences we love.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-secondary mb-2">Seamless Door-to-Door</h3>
                    <p className="text-muted-foreground">Departing from Hyderabad, everything from transport to accommodation is perfectly arranged.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <PhoneCall className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-secondary mb-2">Always One Call Away</h3>
                    <p className="text-muted-foreground">No automated bots. When you need help during your trip, you speak directly to us.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-10 md:p-16 text-center">
              <h2 className="text-3xl md:text-5xl font-bold font-serif text-secondary mb-6">Ready for your next journey?</h2>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                Let's plan something extraordinary. Reach out to us today and let's start crafting your perfect itinerary.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground h-16 px-10 text-lg rounded-full shadow-lg shadow-primary/20">
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-6 w-6" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <span className="text-muted-foreground font-medium">or</span>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-16 px-10 text-lg rounded-full border-secondary/20 text-secondary hover:bg-secondary/5">
                  <a href={PHONE_LINK}>
                    <PhoneCall className="mr-2 h-6 w-6" />
                    Call {PHONE_NUMBER}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-16 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Navigation className="h-8 w-8 text-primary" />
                <span className="font-serif text-3xl font-bold">Brundha Travels</span>
              </div>
              <p className="text-secondary-foreground/70 max-w-xs mb-6">
                Your trusted travel partner in Hyderabad. Creating beautiful memories across India with warmth and dedication.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 font-serif text-white">Contact Us</h4>
              <ul className="space-y-4">
                <li>
                  <a href={PHONE_LINK} className="flex items-center gap-3 text-secondary-foreground/80 hover:text-white transition-colors group">
                    <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                      <PhoneCall className="h-5 w-5" />
                    </div>
                    <span className="font-medium text-lg">+91 {PHONE_NUMBER}</span>
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-secondary-foreground/80 hover:text-white transition-colors group">
                    <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#25D366]/20 group-hover:text-[#25D366] transition-colors">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <span className="font-medium text-lg">WhatsApp Us</span>
                  </a>
                </li>
                <li className="flex items-center gap-3 text-secondary-foreground/80">
                  <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <span className="font-medium">Hyderabad, Telangana</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 font-serif text-white">Quick Links</h4>
              <ul className="space-y-3 text-secondary-foreground/80">
                <li><a href="#destinations" className="hover:text-primary transition-colors">Popular Destinations</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">About Brundha Travels</a></li>
                <li><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Book a Package</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/10 text-center text-secondary-foreground/60 text-sm">
            <p>&copy; {new Date().getFullYear()} Brundha Travels and Places. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
