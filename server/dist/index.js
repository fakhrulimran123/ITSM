"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const client_1 = require("./db/client");
const assets_1 = require("./routes/assets");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use(express_1.default.json());
app.get('/', (req, res) => {
    res.send('Welcome to the IT Management System API');
});
(0, client_1.connectToDatabase)()
    .then(() => {
    console.log('Database connected successfully');
    (0, assets_1.setAssetsRoutes)(app);
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
})
    .catch(err => {
    console.error('Database connection failed:', err);
});
