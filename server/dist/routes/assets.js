"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setAssetsRoutes = setAssetsRoutes;
const express_1 = require("express");
const assetsController_1 = __importDefault(require("../controllers/assetsController"));
const router = (0, express_1.Router)();
const assetService_1 = require("../services/assetService");
const assetService = new assetService_1.AssetService();
const assetsController = new assetsController_1.default(assetService);
function setAssetsRoutes(app) {
    app.get('/assets', assetsController.getAllAssets.bind(assetsController));
    app.post('/assets', assetsController.createAsset.bind(assetsController));
}
