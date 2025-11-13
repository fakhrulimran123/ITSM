// Define Asset and AssetInput types if not imported from elsewhere
export interface Asset {
    id: number;
    // add other asset properties here, e.g. name: string;
}

export interface AssetInput {
    // add properties for asset creation, e.g. name: string;
}

export class AssetService {
    private assets: Asset[] = [];

    fetchAssets(): Asset[] {
        return this.assets;
    }

    addAsset(asset: AssetInput): Asset {
        const newAsset: Asset = {
            id: this.assets.length + 1,
            ...asset
        };
        this.assets.push(newAsset);
        return newAsset;
    }
}