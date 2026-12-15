export interface WhyChooseUsProps {
    id: number;
    name: string;
    image: string;
    body: string;
}

export interface DeviceInfoProps {
    id: number;
    key: string;
    value: string;
}

export interface TestimonialProps {
    id: number;
    name: string;
    feedabck: string;
    image: string;
}


export const WhyChooseUsData: WhyChooseUsProps[] = [
    {
        id: 1,
        name: 'All-in-one device buying',
        image: '/images/device.png',
        body: 'Turn your old tech into cash. Our platform offers a secure, straightforward process for selling all your devices.',
    },
    {
        id: 2,
        name: 'AI-Powered evaluation',
        image: '/images/peekup.png',
        body: 'Easily evaluate your device’s value using our built-in AI system—get an accurate estimate at your convenience before you sell.',
       
    },
    {
        id: 3,
        name: 'Best market value',
        image: '/images/payment.png',
        body: 'We offer a competitive price for your device compared to the market. Sell with confidence and receive the value you deserve.',
     
    },
    {
        id: 4,
        name: 'Convenient pickup scheduling',
        image: '/images/best-price.png',
        body: 'Select a pickup time that aligns with your schedule. We provide flexible options to ensure our customers a seamless and convenient pickup process.',
       
    },
    {
        id: 5,
        name: 'Free doorstep pickup',
        image: '/images/check.png',
        body: 'Eliminate the inconvenience of travel with our doorstep pickup service. We ensure a seamless and convenient selling experience for our customers.',
        
    },
    {
        id: 6,
        name: 'Safe & Instant Payment ',
        image: '/images/clock 1.png',
        body: 'Avoid unnecessary delays in receiving your payment. With our service, you will receive instant payment upon receipt and verification of your device.',
       
    },
];

export const DeviceInfoData: DeviceInfoProps[] = [
    {
        id: 1,
        key: 'Device Encashad',
        value: '21,0000',
    },
    {
        id: 2,
        key: 'Happy User',
        value: '2000+',
       
    },
    {
        id: 3,
        key: 'Reviews',
        value: '10,000+',
     
    },
];

export const TestimonialData: TestimonialProps[] = [
    {
        id: 1,
        name: 'Arbaz Khan',
        feedabck: 'it is very good service, haivng good conversation with executicve service, haivng good conversation with executive service, haivng good conversation with executive service, haivng good conversation with executive service',
        image: "/images/phone_image.webp"
    },
    {
        id: 2,
        name: 'Mehtab Khan',
        feedabck: 'fast service and instance serivce with polite convergation with executive service',
        image: "/images/phone_image.webp"
       
    },
    {
        id: 3,
        name: 'Sunita Mathur',
        feedabck: 'very good price and very fast service with polite conversations with executive serivce',
        image: "/images/phone_image.webp"
     
    },
];

