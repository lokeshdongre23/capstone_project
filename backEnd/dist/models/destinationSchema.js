"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const destinationSchema = new mongoose_1.Schema({
    dname: {
        type: String,
        require: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
});
// const des
//# sourceMappingURL=destinationSchema.js.map