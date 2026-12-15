export type SiteSettings = {
    id: number;
    pickup_charges: string;
    sales_tax: string;
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
    linkedIn: string;
    whatsapp: string;
    email: string;
    mobile: string;
    landline: string;
    address: string;
};

export type SiteSettingsState = {
    result: SiteSettings | undefined;
    success: boolean;
    error: string | null;
    loading: boolean;
};