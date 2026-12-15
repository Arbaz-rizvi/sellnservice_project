export type City = {
    id: number,
    state: string,
    name: string,
}

export type StateWithCity = {
    id: number,
    name: string,
    cities: City[],
}

export type StateWithCityState = {
    results: StateWithCity[] | [],
    loading: boolean,
    success?: boolean,
    error: string | null
}
