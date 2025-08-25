

import express from "express";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
import { createOrderController, getAllOrdersController, getOrdersController, updateOrderStatusController } from "../controllers/orderController.js";


const router = express.Router();

// create order route
router.post("/create-order", requireSignIn, createOrderController);
// get my orders
router.get("/get-orders", requireSignIn, getOrdersController);

// get all orders (admin only)
router.get("/get-orders/all", requireSignIn, isAdmin, getAllOrdersController);
router.patch("/:id/status", requireSignIn, isAdmin, updateOrderStatusController);
export default router;
