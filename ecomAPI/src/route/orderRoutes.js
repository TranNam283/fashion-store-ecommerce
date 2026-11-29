import express from "express";
import orderController from "../controllers/orderController";
import middlewareControllers from "../middlewares/jwtVerify";

const router = express.Router();

router.post(
  "/api/create-new-order",
  middlewareControllers.verifyTokenUser,
  orderController.createNewOrder
);
router.get("/api/get-all-order", orderController.getAllOrders);
router.get("/api/get-detail-order", orderController.getDetailOrderById);
router.put(
  "/api/update-status-order",
  middlewareControllers.verifyTokenUser,
  orderController.updateStatusOrder
);
router.put(
  "/api/update-shipping-info",
  middlewareControllers.verifyTokenAdminOrUser,
  orderController.updateShippingInfo
);
router.put(
  "/api/update-refund-status",
  middlewareControllers.verifyTokenAdmin,
  orderController.updateRefundStatus
);
router.get(
  "/api/get-all-order-by-user",
  middlewareControllers.verifyTokenUser,
  orderController.getAllOrdersByUser
);
router.post(
  "/api/payment-order",
  middlewareControllers.verifyTokenUser,
  orderController.paymentOrder
);
router.post(
  "/api/payment-order-success",
  middlewareControllers.verifyTokenUser,
  orderController.paymentOrderSuccess
);
router.post(
  "/api/payment-order-vnpay-success",
  middlewareControllers.verifyTokenUser,
  orderController.paymentOrderVnpaySuccess
);
router.put("/api/confirm-order", orderController.confirmOrder);
// router.get('/api/get-all-order-by-shipper') - removed, using GHN third-party shipping
router.post(
  "/api/payment-order-vnpay",
  middlewareControllers.verifyTokenUser,
  orderController.paymentOrderVnpay
);
router.post("/api/vnpay_return", orderController.confirmOrderVnpay);
router.put("/api/update-image-order", orderController.updateImageOrder);
router.post("/api/webhook/ghn", orderController.handleGHNWebhook);

export default router;
