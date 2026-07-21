"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Star, Plus, Minus, Check } from "lucide-react";
import { products, Product } from "@/data/products";
import { getWhatsAppOrderLink, getWhatsAppGeneralContactLink, isToteBag } from "@/utils/whatsapp";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { SITE_CONFIG } from "@/utils/config";

export default function Home() {
  const whatsAppLink = getWhatsAppGeneralContactLink();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);
  
  // Find the specific products for the home page showcase
  const butterflyBag = products.find(p => p.id === "butterfly-charm-tote") || products[0];

  const heroWhatsAppUrl = mounted ? getWhatsAppOrderLink(butterflyBag) : "";
  
  const featuredBags = [
    products.find(p => p.id === "floral-garden-bag") || products[1],
    products.find(p => p.id === "bloom-elegance-tote") || products[2],
    products.find(p => p.id === "daisy-dreams-bag") || products[3],
    products.find(p => p.id === "butterfly-charm-tote") || products[0],
  ];

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqItems = [
    {
      q: "Do you take bulk orders for events and corporate gifts?",
      a: "Yes, we specialize in bulk and customized orders for weddings, baby showers, festivals, corporate gifting, and special events. We offer customizable text, names, and customized embroidery. Please fill out our inquiry form or contact us directly on WhatsApp for special wholesale pricing."
    },
    {
      q: "Can I customize the name on the bags?",
      a: "Absolutely! Our 'Personalised Bags' collection is made-to-order. You can specify the exact name, initials, or monogram you want embroidered, along with your choice of floral frame styles. Please message us on WhatsApp with details."
    },
    {
      q: "How long does shipping take?",
      a: "For standard collections, we ship within 2-3 business days. Customized or personalized bags take 5-7 business days to handcraft before shipping. Delivery usually takes 3-5 days across India depending on the location."
    },
    {
      q: "What is your return policy?",
      a: "Since our bags are individually handcrafted (and often personalized), we do not accept general returns unless the item arrives damaged. If there is a manufacturing defect, please contact us on WhatsApp with photos within 24 hours of delivery, and we will issue a replacement."
    },
    {
      q: "What payment methods are supported?",
      a: "We support UPI (GPay, PhonePe, Paytm), Net Banking, and Bank Transfers. We offer FREE SHIPPING on all prepaid orders. Cash on Delivery (COD) is available on request for standard bulk orders with a nominal booking advance."
    }
  ];

  const testimonials = [
    {
      name: "Aanya Sharma",
      city: "Mumbai",
      comment: "I ordered the Floral Garden Bag with my name engraved. The embroidery work is absolutely stunning. I get compliments every time I carry it out!",
      stars: 5
    },
    {
      name: "Meera Patel",
      city: "Ahmedabad",
      comment: "The butterfly charm tote is incredibly beautiful. The canvas quality is heavy-duty and premium. Perfect size for carrying my essentials in style.",
      stars: 5
    },
    {
      name: "Rohan Das",
      city: "New Delhi",
      comment: "Ordered 50 customized bags as return gifts for my daughter's wedding. The seller communicated efficiently on WhatsApp, customized the names perfectly, and delivered on time. Highly recommended!",
      stars: 5
    }
  ];

  const categories = [
    { name: "Floral Collection", image: "/assets/product_3.jpeg", count: 12 },
    { name: "Personalised Bags", image: "/assets/product_11.jpeg", count: 7 },
    { name: "Butterfly Bags", image: "/assets/product_1.jpeg", count: 9 },
    { name: "Classic Collection", image: "/assets/product_17.jpeg", count: 8 },
    { name: "Canvas Bags", image: "/assets/product_8.jpeg", count: 8 },
    { name: "Gift Collection", image: "/assets/product_20.jpeg", count: 4 },
  ];

  const instagramPhotos = [
    "/assets/product_4.jpeg",
    "/assets/product_5.jpeg",
    "/assets/product_12.jpeg",
    "/assets/product_25.jpeg",
    "/assets/product_31.jpeg",
    "/assets/product_40.jpeg",
  ];

  // WhatsApp order link for Special Combo Offers
  const getComboWhatsAppLink = (bagsCount: number, price: number) => {
    let text = "";
    if (price === 999) {
      text = `*🚚 Special offer today 🚚*

*🛍️ BUY 2 GET 1 FREE IN ₹999✅*

*Select 2 Any bags mam 🛍️*

*3/4 Days Delivery 🚚 Time*

*7 Days Return Policy Available ✅*

*Do you want order mam..?*`;
    } else {
      text = `Hello Bagyo Customise Bags ✨

I am interested in ordering the Special Combo Offer.

📦 Combo Details: ${bagsCount} Handcrafted Bag(s)
💰 Price: ₹${price}

Please share the available designs!`;
    }
    return `https://wa.me/${SITE_CONFIG.whatsAppNumber}?text=${encodeURIComponent(text)}`;
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Bagyo Customise Bags",
    "description": "Shop premium handcrafted, embroidered and stylish ladies bags at Bagyo Customise Bags. Explore unique floral, personalized and trending handbag designs.",
    "url": SITE_CONFIG.siteUrl,
    "logo": `${SITE_CONFIG.siteUrl}/assets/product_1.jpeg`,
    "image": `${SITE_CONFIG.siteUrl}/assets/product_1.jpeg`,
    "telephone": `+${SITE_CONFIG.whatsAppNumber}`,
    "priceRange": "₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "H4JR+53F, West Ramkrishna Nagar, Ramkrishan Nagar",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "postalCode": "800020",
      "addressCountry": "IN"
    },
    "sameAs": [
      SITE_CONFIG.instagramUrl,
    ].filter(Boolean)
  };

  const featuredSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Bagyo Customise Bags Featured Collection",
    "numberOfItems": featuredBags.length,
    "itemListElement": featuredBags.map((product, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "item": {
        "@type": "Product",
        "name": product.name,
        "image": `${SITE_CONFIG.siteUrl}${product.image}`,
        "description": isToteBag(product)
          ? `${product.description} Available in Small, Medium and Large sizes. Designed for comfortable everyday use with a 14-inch handle.`
          : product.description,
        "offers": {
          "@type": "Offer",
          "price": product.price,
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock",
          "url": `${SITE_CONFIG.siteUrl}/shop`
        }
      }
    }))
  };

  return (
    <div className="overflow-hidden bg-[#FCF7F5]">
      {/* JSON-LD Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(featuredSchema) }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-24 md:py-28 bg-gradient-to-r from-[#FCF7F5] via-[#FAF2EE]/95 to-[#F0E5DF]/65 overflow-hidden">
        {/* Soft background light folds simulation */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-radial from-white/20 to-transparent pointer-events-none z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Side Content */}
            <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <span className="text-xs font-semibold tracking-[0.4em] text-[#C5A880] uppercase block">
                  Carry Confidence
                </span>
                <h1 className="serif-font text-4xl sm:text-5xl lg:text-[62px] font-normal text-burgundy leading-[1.12] tracking-wide">
                  Elegance in <br />
                  <span className="font-light italic text-[#C5A880]">Every Detail</span>
                </h1>
                <p className="text-[#782f5c]/90 font-sans text-sm sm:text-base max-w-lg leading-relaxed font-light tracking-wide">
                  Premium handcrafted bags designed for every occasion. Experience high-end fashion, meticulous embroidery details, and personalized aesthetics.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              >
                <a
                  href={heroWhatsAppUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-burgundy hover:bg-[#D4AF37] text-white hover:text-burgundy px-9 py-4 rounded-full flex items-center justify-center space-x-3 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-500 ease-out hover:scale-105 shadow-sm hover:shadow-md"
                >
                  <MessageCircle size={16} />
                  <span>Buy From WhatsApp</span>
                </a>
                <Link
                  href="/shop"
                  className="border border-[#5a2345]/35 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-burgundy text-burgundy px-9 py-4 rounded-full text-center text-xs font-bold uppercase tracking-[0.2em] transition-all duration-500 ease-out hover:scale-105"
                >
                  View Collection
                </Link>
              </motion.div>

              {/* Minimalist benefit bullets */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="pt-6 border-t border-[#F0E5DF] flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-[#782f5c]/85 font-medium tracking-wider"
              >
                <span className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  <span>Premium Quality</span>
                </span>
                <span className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  <span>Trendy Designs</span>
                </span>
                <span className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  <span>Limited Stock</span>
                </span>
              </motion.div>
            </div>

            {/* Right Side Image Banner with Badge */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end z-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-md sm:max-w-lg aspect-[4/5] overflow-hidden"
              >
                <Image
                  src="/assets/product_1.jpeg"
                  alt="Bagyo Customise Bags Premium Handcrafted Butterfly Embroidery Ladies Bag"
                  fill
                  sizes="(max-w-768px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
                
                {/* Glass Starting Price Badge */}
                <div className="absolute top-8 right-8 bg-[#5a2345]/85 backdrop-blur-md text-[#F0E5DF] w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center p-3 text-center border border-white/10 shadow-lg z-20 animate-pulse">
                  <span className="text-[7px] sm:text-[9px] uppercase tracking-[0.2em] font-semibold text-[#D4AF37] leading-none">Starting From</span>
                  <span className="serif-font text-base sm:text-xl font-bold mt-1 text-white">₹600/-</span>
                  <span className="text-[7px] sm:text-[8px] uppercase tracking-widest font-light text-white/70">Only</span>
                </div>
              </motion.div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 2. FEATURED PRODUCTS (OUR COLLECTION) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C5A880] uppercase">
            Our Collection
          </span>
          <h2 className="serif-font text-3xl sm:text-4xl font-normal text-burgundy mt-2 mb-4">
            Stylish. Premium. You.
          </h2>
          <div className="w-12 h-1 bg-[#D4AF37] mx-auto mb-12 rounded-full"></div>

          {/* Featured Grid of 4 reference bags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {featuredBags.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onClick={setSelectedProduct}
              />
            ))}
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-burgundy hover:text-[#D4AF37] border-2 border-burgundy hover:border-[#D4AF37] px-8 py-3 rounded-full transition-all duration-300"
          >
            <span>View All Collections</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* 3. HANDCRAFTED WITH LOVE BANNER */}
      <section className="relative py-24 bg-burgundy overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: `url('/assets/product_3.jpeg')` }}></div>
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#782f5c] rounded-full filter blur-3xl opacity-50"></div>
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[#D4AF37] rounded-full filter blur-3xl opacity-20"></div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10 space-y-6">
          <span className="text-xs font-bold tracking-[0.3em] text-[#D4AF37] uppercase">
            Artisan Handiwork
          </span>
          <h2 className="serif-font text-3xl sm:text-4xl lg:text-5xl font-light leading-tight">
            Handcrafted with <span className="italic text-[#D4AF37]">Love & Care</span>
          </h2>
          <p className="text-[#F0E5DF]/90 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            Each bag in our collection is uniquely designed, hand-stitched, and finished with meticulous care to complement your premium style.
          </p>
          <div className="pt-4">
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex bg-[#D4AF37] hover:bg-[#F0E5DF] text-burgundy hover:text-burgundy px-8 py-3.5 rounded-full items-center justify-center space-x-3 text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.03]"
            >
              <MessageCircle size={16} />
              <span>Buy From WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. CATEGORIES */}
      <section className="py-20 bg-[#FCF7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C5A880] uppercase">
            Categories
          </span>
          <h2 className="serif-font text-3xl sm:text-4xl font-normal text-burgundy mt-2 mb-4">
            Browse By Collection
          </h2>
          <div className="w-12 h-1 bg-[#D4AF37] mx-auto mb-12 rounded-full"></div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/shop?category=${encodeURIComponent(category.name)}`}
                className="group flex flex-col items-center bg-white p-4 rounded-2xl border border-[#F0E5DF]/30 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-3 bg-[#FAF2EE]">
                  <Image
                    src={category.image}
                    alt={`Bagyo Customise Bags ${category.name} - Handcrafted Premium Ladies Handbags Collection`}
                    fill
                    sizes="(max-w-768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h3 className="serif-font text-xs sm:text-sm font-semibold text-burgundy text-center group-hover:text-[#D4AF37] transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SPECIAL COMBO OFFER SECTION */}
      <section id="special-offer" className="py-20 bg-[#FAF2EE]/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C5A880] uppercase">
            Limited Time Deal
          </span>
          <h2 className="serif-font text-3xl sm:text-4xl font-normal text-burgundy mt-2 mb-4">
            Special Combo Offer
          </h2>
          <p className="text-xs text-[#782f5c]/80 max-w-md mx-auto mb-12">
            Elevate your bag closet. Order together to unlock these exclusive luxury savings.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Card 1 Bag */}
            <div className="bg-white rounded-2xl p-8 border border-[#F0E5DF] flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A880]">Solo Elegance</span>
                <h3 className="serif-font text-2xl font-bold text-burgundy">1 Handcrafted Bag</h3>
                <div className="text-3xl font-extrabold text-burgundy pt-2">₹600</div>
                <p className="text-xs text-gray-500 font-light pt-2">Choose any 1 premium canvas bag from our regular collection.</p>
              </div>
              <a
                href={getComboWhatsAppLink(1, 600)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 bg-burgundy hover:bg-[#D4AF37] text-white hover:text-burgundy py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors flex items-center justify-center space-x-2"
              >
                <MessageCircle size={14} />
                <span>Buy Now</span>
              </a>
            </div>

            {/* Card 2 Bags (Most Popular Highlighted) */}
            <div className="bg-white rounded-2xl p-8 border-2 border-[#D4AF37] flex flex-col justify-between shadow-lg relative -translate-y-2 md:-translate-y-4">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-burgundy text-[9px] font-extrabold uppercase px-4 py-1.5 rounded-full tracking-widest shadow-sm">
                Most Popular
              </div>
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">Special Deal</span>
                <h3 className="serif-font text-2xl font-bold text-burgundy">BUY 2 GET 1 FREE</h3>
                <div className="text-3xl font-extrabold text-burgundy pt-2">₹999</div>
                <div className="text-xs text-gray-600 space-y-1.5 pt-4 text-left border-t border-[#F0E5DF]/50 mt-4">
                  <p>🚚 <strong>Special offer today 🚚</strong></p>
                  <p>🛍️ <strong>BUY 2 GET 1 FREE IN ₹999 ✅</strong></p>
                  <p>✨ Select 2 Any bags mam 🛍️</p>
                  <p>🚚 3/4 Days Delivery Time</p>
                  <p>✅ 7 Days Return Policy Available</p>
                </div>
              </div>
              <a
                href={getComboWhatsAppLink(3, 999)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 bg-burgundy hover:bg-[#D4AF37] text-white hover:text-burgundy py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
              >
                <MessageCircle size={14} />
                <span>Buy Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C5A880] uppercase">
            Our Standards
          </span>
          <h2 className="serif-font text-3xl sm:text-4xl font-normal text-burgundy mt-2 mb-4">
            Why Bagyo Customise Bags?
          </h2>
          <div className="w-12 h-1 bg-[#D4AF37] mx-auto mb-16 rounded-full"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-3 p-6 rounded-2xl bg-[#FCF7F5] border border-[#F0E5DF]/20">
              <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center mx-auto text-burgundy">
                <Check size={20} className="text-burgundy" />
              </div>
              <h3 className="serif-font text-base font-bold text-burgundy">Handcrafted Artistry</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">Each design is meticulously embroidered and stitched with care, creating unique styles.</p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-[#FCF7F5] border border-[#F0E5DF]/20">
              <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center mx-auto text-burgundy">
                <Check size={20} className="text-burgundy" />
              </div>
              <h3 className="serif-font text-base font-bold text-burgundy">Premium Quality</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">Made from organic, heavy-density canvas, quality metals, and robust double stitching.</p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-[#FCF7F5] border border-[#F0E5DF]/20">
              <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center mx-auto text-burgundy">
                <Check size={20} className="text-burgundy" />
              </div>
              <h3 className="serif-font text-base font-bold text-burgundy">Affordable Luxury</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">Premium look and durability starting from just ₹600/- without retail markups.</p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-[#FCF7F5] border border-[#F0E5DF]/20">
              <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center mx-auto text-burgundy">
                <Check size={20} className="text-burgundy" />
              </div>
              <h3 className="serif-font text-base font-bold text-burgundy">Secure WhatsApp Orders</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">Chat directly with the business owner, confirm customizations, and track your package.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TOTE BAG SIZE GUIDE SECTION */}
      <section className="py-20 bg-[#FCF7F5] border-t border-[#F0E5DF]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C5A880] uppercase">
            Size Guide
          </span>
          <h2 className="serif-font text-3xl sm:text-4xl font-normal text-burgundy mt-2 mb-2">
            Find Your Perfect Size
          </h2>
          <p className="text-xs text-gray-400 font-light mb-12 max-w-sm mx-auto">
            Choose the tote that fits your everyday needs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-5xl mx-auto">
            {/* SMALL CARD */}
            <div className="bg-white rounded-3xl border border-[#F0E5DF]/50 p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center">
              <span className="text-xs font-semibold tracking-wider text-[#C5A880] uppercase mb-4">Small</span>
              
              {/* Bag Silhouette Representation (Smaller scale) */}
              <div className="relative w-28 h-24 bg-[#FAF2EE]/50 border border-[#C5A880]/30 rounded-2xl flex items-center justify-center mb-6">
                {/* Visual handle lines */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-10 h-6 border-t border-x border-dashed border-[#C5A880]/60 rounded-t-full"></div>
                {/* Label inside */}
                <span className="text-[10px] font-bold text-burgundy/80">13&quot; × 12&quot;</span>
              </div>

              {/* Dimensions list */}
              <div className="w-full space-y-2 border-y border-[#FAF2EE] py-3 mb-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Width</span>
                  <span className="font-semibold text-burgundy">13 inches</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Length</span>
                  <span className="font-semibold text-burgundy">12 inches</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Handle drop</span>
                  <span className="font-semibold text-burgundy">14 inches</span>
                </div>
              </div>

              {/* Best For list */}
              <div className="w-full text-left space-y-1.5">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#C5A880] block mb-1">Best For:</span>
                <ul className="text-[11px] text-gray-500 font-light space-y-1 pl-3.5 list-disc">
                  <li>Daily essentials</li>
                  <li>Quick shopping</li>
                  <li>Light everyday use</li>
                </ul>
              </div>
            </div>

            {/* MEDIUM CARD */}
            <div className="bg-white rounded-3xl border-2 border-burgundy p-6 shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-burgundy text-white text-[8px] font-bold uppercase px-3 py-1 tracking-widest rounded-bl-xl">
                Most Popular
              </div>
              <span className="text-xs font-semibold tracking-wider text-[#C5A880] uppercase mb-4">Medium</span>
              
              {/* Bag Silhouette Representation (Medium scale) */}
              <div className="relative w-36 h-28 bg-[#782f5c]/5 border border-burgundy/30 rounded-2xl flex items-center justify-center mb-6">
                {/* Visual handle lines */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-12 h-7 border-t border-x border-dashed border-burgundy/60 rounded-t-full"></div>
                {/* Label inside */}
                <span className="text-[10px] font-bold text-burgundy">16&quot; × 15&quot;</span>
              </div>

              {/* Dimensions list */}
              <div className="w-full space-y-2 border-y border-[#FAF2EE] py-3 mb-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Width</span>
                  <span className="font-semibold text-burgundy">16 inches</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Length</span>
                  <span className="font-semibold text-burgundy">15 inches</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Handle drop</span>
                  <span className="font-semibold text-burgundy">14 inches</span>
                </div>
              </div>

              {/* Best For list */}
              <div className="w-full text-left space-y-1.5">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#C5A880] block mb-1">Best For:</span>
                <ul className="text-[11px] text-gray-500 font-light space-y-1 pl-3.5 list-disc">
                  <li>College</li>
                  <li>Office</li>
                  <li>Everyday carry</li>
                </ul>
              </div>
            </div>

            {/* LARGE CARD */}
            <div className="bg-white rounded-3xl border border-[#F0E5DF]/50 p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center">
              <span className="text-xs font-semibold tracking-wider text-[#C5A880] uppercase mb-4">Large</span>
              
              {/* Bag Silhouette Representation (Large scale) */}
              <div className="relative w-44 h-32 bg-[#FAF2EE]/50 border border-[#C5A880]/30 rounded-2xl flex items-center justify-center mb-6">
                {/* Visual handle lines */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-14 h-8 border-t border-x border-dashed border-[#C5A880]/60 rounded-t-full"></div>
                {/* Label inside */}
                <span className="text-[10px] font-bold text-burgundy/80">18&quot; × 17&quot;</span>
              </div>

              {/* Dimensions list */}
              <div className="w-full space-y-2 border-y border-[#FAF2EE] py-3 mb-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Width</span>
                  <span className="font-semibold text-burgundy">18 inches</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Length</span>
                  <span className="font-semibold text-burgundy">17 inches</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Handle drop</span>
                  <span className="font-semibold text-burgundy">14 inches</span>
                </div>
              </div>

              {/* Best For list */}
              <div className="w-full text-left space-y-1.5">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#C5A880] block mb-1">Best For:</span>
                <ul className="text-[11px] text-gray-500 font-light space-y-1 pl-3.5 list-disc">
                  <li>Travel</li>
                  <li>Shopping</li>
                  <li>Extra storage</li>
                </ul>
              </div>
            </div>
          </div>

          <p className="mt-8 text-[10px] italic text-[#C5A880] max-w-sm mx-auto">
            * Measurements are approximate and may vary slightly due to the handcrafted nature of the product.
          </p>
        </div>
      </section>

      {/* 7. GALLERY SHOWCASE */}
      <section className="py-20 bg-[#FCF7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C5A880] uppercase">
            Craftsmanship
          </span>
          <h2 className="serif-font text-3xl sm:text-4xl font-normal text-burgundy mt-2 mb-4">
            Product Gallery Showcase
          </h2>
          <p className="text-xs text-[#782f5c]/85 mb-10">
            Explore our handcrafted, customized luxury bag collection designed with meticulous embroidery.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            {instagramPhotos.map((photo, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden shadow-sm group bg-[#FAF2EE]">
                <Image
                  src={photo}
                  alt={`Bagyo Customise Bags Handcrafted Ladies Bag - Showcase ${index + 1}`}
                  fill
                  sizes="(max-w-768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

          <Link
            href="/shop"
            className="inline-flex bg-burgundy hover:bg-[#D4AF37] text-white hover:text-burgundy px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors items-center space-x-2"
          >
            <span>Explore All Products</span>
          </Link>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C5A880] uppercase">
            Reviews
          </span>
          <h2 className="serif-font text-3xl sm:text-4xl font-normal text-burgundy mt-2 mb-12">
            What Our Customers Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-[#FCF7F5] p-6 rounded-2xl border border-[#F0E5DF]/30 space-y-4">
                <div className="flex text-[#D4AF37] space-x-0.5">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={14} fill="#D4AF37" />
                  ))}
                </div>
                <p className="text-xs text-[#782f5c]/95 leading-relaxed font-light italic">
                  &ldquo;{t.comment}&rdquo;
                </p>
                <div className="pt-2 border-t border-[#F0E5DF]/50 flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-burgundy">
                  <span>{t.name}</span>
                  <span className="text-[#C5A880]">{t.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-20 bg-[#FAF2EE]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-[0.3em] text-[#C5A880] uppercase">
              Support
            </span>
            <h2 className="serif-font text-3xl sm:text-4xl font-normal text-burgundy mt-2 mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-12 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-[#F0E5DF]/40 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center text-[#250B1C] hover:text-burgundy transition-colors focus:outline-none"
                  >
                    <span className="text-sm font-semibold tracking-wider font-sans uppercase">
                      {item.q}
                    </span>
                    <span className="text-[#D4AF37] shrink-0 ml-4">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs text-gray-500 font-light leading-relaxed border-t border-[#FAF2EE] pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STICKY BOTTOM BUTTON FOR WHATSAPP (Desktop floating, mobile is handled in BottomNav) */}
      <div className="hidden md:block fixed bottom-8 right-8 z-30">
        <a
          href={whatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
          title="Chat with us on WhatsApp"
        >
          <MessageCircle size={28} />
        </a>
      </div>

      {/* Product Detail Overlay Modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
}
