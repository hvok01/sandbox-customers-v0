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
exports.createCustomerController = createCustomerController;
function createCustomerController(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { db } = req.app;
            const { name, email, phone, address } = req.body;
            if (!name) {
                return res.status(400).json({ message: "Name is required." });
            }
            if (!email) {
                return res.status(400).json({ message: "Email is required." });
            }
            if (!phone) {
                return res.status(400).json({ message: "Phone is required." });
            }
            if (!address) {
                return res.status(400).json({ message: "Address is required." });
            }
            const existingCustomer = yield db.collection("sandboxcollection").findOne({
                email: email.toLowerCase(),
            });
            if (existingCustomer) {
                return res.status(400).json({ message: "Customer already exists!" });
            }
            const result = yield db.collection("sandboxcollection").insertOne({
                name,
                email,
                phone,
                address,
            });
            if (result.acknowledged) {
                res.status(200).json({ message: "Customer created" });
            }
            else {
                throw new Error("Customer not created.");
            }
        }
        catch (error) {
            res.status(500).json({ error: error.toString() });
        }
    });
}
