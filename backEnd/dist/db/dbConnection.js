"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
/*
This perticular method is use to connect the NOde js To the DataBAse
here i am using the mongodb data Base;
DBname = travelmate
*/
const dbConnection = () => __awaiter(void 0, void 0, void 0, function* () {
    const connectUri = process.env.MONGO_DB_URI;
    yield mongoose_1.default
        .connect(connectUri)
        .then(() => {
        console.log("DataBAse IS connected.................");
    })
        .catch((error) => {
        console.error("Somthin Goes Wrong..", error);
    });
});
exports.default = dbConnection;
//# sourceMappingURL=dbConnection.js.map