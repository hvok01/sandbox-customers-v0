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
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCustomerController = getCustomerController;
const mongodb_1 = require("mongodb");
function getCustomerController(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { db } = req.app;
            const { id } = req.params;
            if (!id) {
                return res.status(400).json({ message: "Customer ID is required." });
            }
            const parsedId = mongodb_1.ObjectId.createFromHexString(id);
            const result = yield db
                .collection("sandboxcollection")
                .findOne({ _id: parsedId });
            if (!result) {
                return res.status(404).json({ message: "Customer not found. " });
            }
            res.status(200).json({ message: "Customer retrieved", customer: result });
        }
        catch (error) {
            res.status(500).json({ error: error.toString() });
        }
    });
}
