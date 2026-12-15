type OgImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

type OpenGraph = {
  title: string;
  description: string;
  url: string;
  type?: string;
  images?: OgImage[];
};

type CategoryMetadata = {
  title: string;
  description: string;
  openGraph?: OpenGraph;
};

export const categoryMetadataConfig: Record<string, CategoryMetadata> = {
  "sell-phones": {
    title:
      "Sell Old Phones Online with Quick Payment & Free Home Pickup",

    description:
      "Sell old phones online with competitive resale evaluation and free home pickup across India. We buy used smartphones from leading brands with secure payment and professional data wiping services. Get market value for your mobile.",

    openGraph: {
      title:
        "Sell Old Phones Online with Instant Cash & Free Pickup",

      description:
        "Sell old phones online with fair market pricing and free home pickup across India. We buy used smartphones from leading brands with secure payment and professional data wiping.",

      url: "https://www.sellnservice.com/sell-phones",

      type: "website",

      images: [
        {
          url: "https://www.sellnservice.com/images/sns-lg.webp",
          width: 1200,
          height: 630,
          alt: "Sell Phones Online",
        },
      ],
    },
  },

  "sell-laptops": {
    title:
      "Sell Laptops Online - Used MacBook Resale Service",

    description:
      "Sell laptops online - MacBook with market-based pricing and home evaluation. Get quick payment for your used laptop with professional data wiping and secure payout across India. Trusted laptop selling service.",

    openGraph: {
      title:
        "Sell Laptops Online - Used MacBook Resale Service",

      description:
        "Sell laptops online with competitive resale prices. Get instant cash for MacBook with free pickup and secure payment across India.",

      url: "https://www.sellnservice.com/sell-laptops",

      type: "website",

      images: [
        {
          url: "https://www.sellnservice.com/images/sns-lg.webp",
          width: 1200,
          height: 630,
          alt: "Sell Laptops Online",
        },
      ],
    },
  },

  "sell-tablets": {
    title:
      "Sell Tablets Online - iPad & Android Tablet Resale",

    description:
      "Sell tablets online - iPad, Samsung, Xiaomi & Android tablets with competitive market offers. We provide device inspection and home collection with secure payment. Get fair value for your tablet.",

    openGraph: {
      title:
        "Sell Tablets Online - iPad & Android Tablet Resale",

      description:
        "Sell tablets online with instant cash offers. We provide technician inspection and doorstep collection with secure payment across India.",

      url: "https://www.sellnservice.com/sell-tablets",

      type: "website",

      images: [
        {
          url: "https://www.sellnservice.com/images/sns-lg.webp",
          width: 1200,
          height: 630,
          alt: "Sell Tablets Online",
        },
      ],
    },
  },

  "sell-watches": {
    title:
      "Sell Watches Online - Apple Watch Resale Service",

    description:
      "Sell watches online - Apple Watch exchange service with market-based pricing. Get quick payment for your used smartwatch with device inspection and secure payout. Trusted watch selling service across India.",

    openGraph: {
      title:
        "Sell Watches Online - Apple Watch Resale Service",

      description:
        "Sell watches online with instant cash offers. We buy Apple Watch with free pickup and secure payment across India.",

      url: "https://www.sellnservice.com/sell-watches",

      type: "website",

      images: [
        {
          url: "https://www.sellnservice.com/images/sns-lg.webp",
          width: 1200,
          height: 630,
          alt: "Sell Watches Online",
        },
      ],
    },
  },

  "repair-phones": {
    title: "Repair Phones Online | Expert Mobile Repair with Doorstep Support",

    description:
      "Get your phone repaired by certified technicians with genuine parts, transparent pricing, and doorstep pickup & delivery. Fast, reliable, and hassle-free smartphone repair service across India.",

    openGraph: {
      title: "Phone Repair Services | SellNService",

      description:
        "Book professional phone repair services with genuine parts, expert technicians, transparent pricing, and doorstep support across India.",

      url: "https://www.sellnservice.com/repair-phones",

      type: "website",

      images: [
        {
          url: "https://www.sellnservice.com/images/sns-lg.webp",
          width: 1200,
          height: 630,
          alt: "Phone Repair Services",
        },
      ],
    },
  },

  "repair-tablets": {
    title: "Repair Tablets Online | Fast & Reliable Tablet Repair Online",

    description:
      "Repair your tablet with certified technicians using genuine parts. We offer doorstep pickup & delivery, transparent pricing, and quick turnaround for all major tablet brands across India.",

    openGraph: {
      title: "Tablet Repair Services | SellNService",

      description:
        "Professional tablet repair services with genuine parts, skilled technicians, and convenient doorstep support for all leading tablet brands.",

      url: "https://www.sellnservice.com/repair-tablets",

      type: "website",

      images: [
        {
          url: "https://www.sellnservice.com/images/sns-lg.webp",
          width: 1200,
          height: 630,
          alt: "Tablet Repair Services",
        },
      ],
    },
  },
};