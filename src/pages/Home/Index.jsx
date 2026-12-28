import { useContext } from "react";
import { Box } from "@mui/material";

import StorefrontContext from "../../context/StorefrontContext";

import ErrorState from "./ErrorState";
import LoadingState from "./LoadingState";
import HeroSection from "./HeroSection";
import TrustSection from "./TrustSection";
import { CollectionSection } from "./CollectionsSection";
import ProductsSection from "./ProductsSection";
import OffersSection from "./OffersSection";
import ReviewsSection from "./ReviewsSection";
import NewsletterSection from "./NewsletterSection";
import FooterCTA from "./FooterCTA";
import CategoryShowcaseSection from "./CategoryShowcaseSection";
import { RecommendedSection } from "./RecommendedSection";

export default function Home() {
  const {
    error,
    storeStatus,
    refreshStorefront,
    // home,
    collections,
    recommendedProducts,
  } = useContext(StorefrontContext);
  const storefront = {
    business: {
      id: "business-id",

      name: "Raj Mobile Point",

      slug: "raj-mobile-point",

      logo: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png",

      description:
        "Your trusted destination for smartphones, accessories, repairs and genuine mobile gadgets.",

      category: "mobile",

      verified: true,
    },

    page: {
      hero: {
        title: "Upgrade to the Latest Smartphones",

        subtitle:
          "Discover the newest iPhone, Samsung, OnePlus, Vivo, Oppo and Xiaomi devices with exciting exchange offers, instant bank discounts and genuine accessories.",

        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1920&q=80",

        badge: "Authorized Mobile Store",

        cta: {
          text: "Shop Smartphones",
          link: "/products",
        },

        secondaryCta: {
          text: "Browse Accessories",
          link: "/collections",
        },

        trustLine: "100% Genuine Products • GST Billing • Fast Delivery",

        socialProof: "10,000+ happy customers across the region.",

        offerTitle: "Exchange Bonus up to ₹15,000",

        offerDescription:
          "Limited-time exchange offers on selected flagship smartphones.",

        featuredCollection: "Latest Smartphones",
      },

      categoryShowcase: {
        title: "Everything Your Mobile Needs",

        subtitle:
          "From flagship smartphones to premium accessories and repair services.",

        banner: {
          image:
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1600&q=80",

          alt: "Latest Smartphones",

          overlay: true,

          overlayOpacity: 0.45,
        },

        primaryCTA: {
          text: "Shop Now",

          link: "/products",
        },

        secondaryCTA: {
          text: "Explore Categories",

          link: "/collections",
        },

        categories: [
          {
            id: "smartphones",

            slug: "smartphones",

            name: "Smartphones",

            image:
              "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
          },

          {
            id: "accessories",

            slug: "mobile-accessories",

            name: "Accessories",

            image:
              "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=700&q=80",
          },

          {
            id: "repair-service",

            slug: "repair-service",

            name: "Repair & Service",

            image:
              "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
          },
        ],
      },

      newsletter: {
        title: "Never Miss a Smartphone Launch",

        subtitle:
          "Subscribe to receive launch updates, flash sale alerts, exclusive coupons and exchange offers.",

        description:
          "Be the first to know about new arrivals, bank offers and exclusive member discounts.",

        buttonText: "Subscribe",

        placeholder: "Enter your email address",
      },

      seo: {
        title: "Raj Mobile Point | Smartphones & Accessories",

        description:
          "Buy genuine smartphones, accessories, smartwatches, earbuds and repair services at Raj Mobile Point.",
      },
    },

    data: {
      collections: [
        {
          id: "latest-smartphones",

          name: "Latest Smartphones",

          description:
            "Explore the newest flagship Android phones and iPhones.",

          image:
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
        },

        {
          id: "premium-accessories",

          name: "Premium Accessories",

          description:
            "Chargers, earbuds, power banks, cables and protective cases.",

          image:
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
        },

        {
          id: "gaming-essentials",

          name: "Gaming Essentials",

          description:
            "Gaming phones, wireless controllers, cooling fans and RGB accessories.",

          image:
            "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=900&q=80",
        },

        {
          id: "repair-service",

          name: "Repair & Service",

          description:
            "Expert screen replacement, battery replacement and software solutions.",

          image:
            "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        },
      ],

      recommendedProducts: [
        {
          id: "iphone-16-pro",

          name: "Apple iPhone 16 Pro",

          brand: "Apple",

          price: 129999,

          image:
            "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
        },

        {
          id: "galaxy-s25-ultra",

          name: "Samsung Galaxy S25 Ultra",

          brand: "Samsung",

          price: 119999,

          image:
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
        },

        {
          id: "oneplus-13",

          name: "OnePlus 13",

          brand: "OnePlus",

          price: 69999,

          image:
            "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80",
        },

        {
          id: "wireless-earbuds",

          name: "ANC Wireless Earbuds",

          brand: "SoundPods",

          price: 4999,

          image:
            "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80",
        },

        {
          id: "smart-watch",

          name: "AMOLED Smart Watch",

          brand: "SyncWear",

          price: 5999,

          image:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        },

        {
          id: "power-bank",

          name: "20000mAh Fast Charging Power Bank",

          brand: "PowerMax",

          price: 2499,

          image:
            "https://images.unsplash.com/photo-1585338447937-7082f8fc763d?auto=format&fit=crop&w=800&q=80",
        },

        {
          id: "gan-charger",

          name: "65W GaN Fast Charger",

          brand: "ChargePro",

          price: 1999,

          image:
            "https://images.unsplash.com/photo-1615526675159-e248c3021d3?auto=format&fit=crop&w=800&q=80",
        },

        {
          id: "premium-case",

          name: "Premium Shockproof Case",

          brand: "ArmorCase",

          price: 999,

          image:
            "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80",
        },
      ],

      offers: [
        {
          id: "exchange-offer",

          title: "Exchange Bonus up to ₹15,000",

          description:
            "Trade in your old smartphone and get instant savings on selected models.",

          couponCode: "EXCHANGE15K",
        },

        {
          id: "bank-offer",

          title: "10% Instant Bank Discount",

          description:
            "Avail instant discount using eligible credit and debit cards.",

          couponCode: "BANK10",
        },

        {
          id: "free-accessory",

          title: "Free Tempered Glass",

          description:
            "Get a premium tempered glass with every smartphone purchase.",

          couponCode: "FREEGLASS",
        },
      ],

      reviews: [
        {
          id: 1,
          customer: "Rahul Kumar",
          rating: 5,
          comment:
            "Best mobile shop in town. Genuine phones and excellent after-sales service.",
        },

        {
          id: 2,
          customer: "Priya Sharma",
          rating: 5,
          comment:
            "Amazing prices, friendly staff and quick delivery. Highly recommended.",
        },

        {
          id: 3,
          customer: "Amit Verma",
          rating: 4.8,
          comment:
            "Purchased my Samsung flagship here. Smooth experience and original products.",
        },

        {
          id: 4,
          customer: "Neha Singh",
          rating: 5,
          comment:
            "Battery replacement completed within an hour. Professional technicians.",
        },
      ],
    },
  };

  if (storeStatus === "booting") {
    return <LoadingState />;
  }

  if (storeStatus === "bootstrap-error") {
    return <ErrorState error={error} onRetry={refreshStorefront} />;
  }

  return (
    <Box component="main" sx={{ bgcolor: "background.default" }}>
      <HeroSection heroSection={storefront.page.hero} />
      {/* <TrustSection /> */}
      <CategoryShowcaseSection data={storefront.page.categoryShowcase} />
      <CollectionSection data={storefront.data.collections} />
      <CategoryShowcaseSection data={storefront.page.categoryShowcase} />
      <RecommendedSection data={storefront.data.recommendedProducts} />
      {/* <ProductsSection /> */}
      {/* <OffersSection /> */}
      {/* <ReviewsSection /> */}
      <NewsletterSection data={storefront.page.newsletter} />
      {/* <FooterCTA /> */}
    </Box>
  );
}
