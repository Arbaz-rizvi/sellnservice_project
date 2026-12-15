export type Testimonial = {
    id: number;
    image: string;
    name: string;
    designation: string;
    ratings: number;
    feedback: string;
};

export type TestimonialList = {
    testimonials: Testimonial[] | undefined;
    success?: boolean;
    error: string | null;
};
