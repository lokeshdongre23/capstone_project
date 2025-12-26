"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// console.log("hello from server");
// import Statements
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const dbConnection_1 = __importDefault(require("./db/dbConnection"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
// middle Wares
dotenv_1.default.config();
app.use((0, cors_1.default)()); // use to enable the core polics
const port = process.env.PORT;
// DB Connection
(0, dbConnection_1.default)();
// EndPoints
app.get("/favicon.ico", () => {
    return "";
});
// -> This is use to cheack the server is runnning or not
app.get("/", (req, res) => {
    res.send("Welcome Brooo");
});
// connecting the server in #PORT(definein .env file)
app.listen(port, () => {
    console.log(`Server satarded on port ${port}`);
});
//# sourceMappingURL=server.js.map