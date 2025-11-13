// src/routes/assets.ts
import { Express, Request, Response } from "express";
import { connectToDatabase } from "../db/client";
import { ObjectId } from "mongodb";

export const setAssetsRoutes = (app: Express) => {
  // ✅ GET all assets
  app.get("/api/assets", async (req: Request, res: Response) => {
    try {
      const db = await connectToDatabase();
      const assets = await db.collection("assets").find({}).toArray();
      res.json(assets);
    } catch (error) {
      console.error("❌ Error fetching assets:", error);
      res.status(500).json({ error: "Database connection failed" });
    }
  });

  // ✅ GET asset by ID
  app.get("/api/assets/:id", async (req: Request, res: Response) => {
    try {
      const db = await connectToDatabase();
      const asset = await db
        .collection("assets")
        .findOne({ _id: new ObjectId(req.params.id) });

      if (!asset) return res.status(404).json({ error: "Asset not found" });

      res.json(asset);
    } catch (error) {
      console.error("❌ Error fetching asset:", error);
      res.status(500).json({ error: "Failed to fetch asset" });
    }
  });

  // ✅ POST create new asset
  app.post("/api/assets", async (req: Request, res: Response) => {
    try {
      const db = await connectToDatabase();
      const newAsset = req.body;

      console.log("📥 POST /api/assets - Received data:", newAsset);

      if (!newAsset || !newAsset.assetTagId) {
        console.log("❌ Validation failed: Missing 'assetTagId' field");
        return res.status(400).json({ error: "Asset Tag ID is required" });
      }

      const result = await db.collection("assets").insertOne(newAsset);
      console.log("✅ Asset created with ID:", result.insertedId);

      res.status(201).json({
        message: "Asset created successfully",
        asset: { _id: result.insertedId, ...newAsset },
      });
    } catch (error) {
      console.error("❌ Error inserting asset:", error);
      res.status(500).json({ error: "Failed to insert asset" });
    }
  });

  // ✅ PUT update asset by ID
  app.put("/api/assets/:id", async (req: Request, res: Response) => {
    try {
      const db = await connectToDatabase();

      // Make a copy and remove _id before updating
      const { _id, ...updatedAsset } = req.body;

      const result = await db
        .collection("assets")
        .updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: updatedAsset }
        );

      if (result.matchedCount === 0)
        return res.status(404).json({ error: "Asset not found" });

      res.json({ message: "Asset updated successfully" });
    } catch (error) {
      console.error("❌ Error updating asset:", error);
      res.status(500).json({ error: "Failed to update asset" });
    }
  });


  // ✅ DELETE asset by ID
  app.delete("/api/assets/:id", async (req: Request, res: Response) => {
    try {
      const db = await connectToDatabase();
      const result = await db
        .collection("assets")
        .deleteOne({ _id: new ObjectId(req.params.id) });

      if (result.deletedCount === 0)
        return res.status(404).json({ error: "Asset not found" });

      res.json({ message: "Asset deleted successfully" });
    } catch (error) {
      console.error("❌ Error deleting asset:", error);
      res.status(500).json({ error: "Failed to delete asset" });
    }
  });
};