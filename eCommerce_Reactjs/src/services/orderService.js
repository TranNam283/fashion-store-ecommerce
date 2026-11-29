import axios from "../axios";

export const createNewOrderService = (data) => {
  return axios.post(`/api/create-new-order`, data);
};
export const getAllOrder = (data) => {
  return axios.get(
    `/api/get-all-order?limit=${data.limit}&offset=${data.offset}&statusId=${data.statusId}`
  );
};
export const getDetailOrder = (id) => {
  return axios.get(`/api/get-detail-order?id=${id}`);
};
export const updateStatusOrderService = (data) => {
  return axios.put(`/api/update-status-order`, data);
};
export const updateShippingInfoService = (data) => {
  return axios.put(`/api/update-shipping-info`, data);
};

export const updateRefundStatusService = (data) => {
  return axios.put(`/api/update-refund-status`, data);
};

export const getAllOrdersByUser = (userId) => {
  return axios.get(`/api/get-all-order-by-user?userId=${userId}`);
};
export const paymentOrderService = (data) => {
  return axios.post(`/api/payment-order`, data);
};
export const paymentOrderSuccessService = (data) => {
  return axios.post(`/api/payment-order-success`, data);
};
export const paymentOrderVnpaySuccessService = (data) => {
  return axios.post(`/api/payment-order-vnpay-success`, data);
};
export const paymentOrderVnpayService = (data) => {
  return axios.post(`/api/payment-order-vnpay`, data);
};
export const confirmOrderVnpay = (data) => {
  return axios.post(`/api/vnpay_return`, data);
};
