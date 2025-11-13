"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetService = void 0;
class AssetService {
    constructor() {
        this.assets = [];
    }
    fetchAssets() {
        return this.assets;
    }
    addAsset(asset) {
        const newAsset = Object.assign({ id: this.assets.length + 1 }, asset);
        this.assets.push(newAsset);
        return newAsset;
    }
}
exports.AssetService = AssetService;
