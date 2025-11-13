export interface Asset {
    id: string;
    name: string;
    type: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface AssetInput {
    name: string;
    type: string;
}