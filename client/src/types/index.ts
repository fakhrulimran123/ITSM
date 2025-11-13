export interface Asset {
    _id: string;
    assetTagId: string;
    type: string;
    year: string;
    osVersion: string;
    brand: string;
    model: string;
    serialNo: string;
    description: string;
    site: string;
    department: string;
    user: string;
    kasperskyRemarks: string;
    status: string;
}

export interface AssetProps {
    asset: Asset;
    onDelete: (id: string) => void;
}