import { Request, Response } from 'express';
// Import or define AssetService type
import { AssetService } from '../services/assetService';

class AssetsController {
    constructor(private assetService: AssetService) {}

    async getAllAssets(req: Request, res: Response) {
        try {
            const assets = await this.assetService.fetchAssets();
            res.status(200).json(assets);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching assets', error });
        }
    }

    async createAsset(req: Request, res: Response) {
        try {
            const assetData = req.body;
            const newAsset = await this.assetService.addAsset(assetData);
            res.status(201).json(newAsset);
        } catch (error) {
            res.status(500).json({ message: 'Error creating asset', error });
        }
    }
}

export default AssetsController;