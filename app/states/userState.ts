export type UserAddress = {
    id: number;
    name: string;
    street: string;
    landmark: string;
    state: string;
    city: string;
};

export type UserAddressState = {
    user_address: UserAddress[];
    error: null;
    loading: boolean;
}