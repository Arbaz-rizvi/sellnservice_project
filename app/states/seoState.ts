export type Meta = {
    id: number;
    title: string;
    description: string;
};

export type BlogMeta = {
    id: number;
    title: string;
    description: string;
    slug: string;
};

export type MetaState = {
    result: Meta | undefined,
    success?: boolean;
    error: string | null;
    loading: boolean;
}

export type BlogMetaState = {
    result: BlogMeta | undefined,
    success?: boolean;
    error: string | null;
    loading: boolean;
}
