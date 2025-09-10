import { BaseFetch } from "../main-model"
export default class CustomerModel extends BaseFetch {
    getCustomerBy = (data) =>
    this.authFetch({
      url: "customer/getCustomerBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getCustomerById = (data) =>
    this.authFetch({
      url: "customer/getCustomerById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateCustomerById = (data) =>
    this.authFetch({
      url: "customer/updateCustomerById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertCustomer = (data) =>
    this.authFetch({
      url: "customer/insertCustomer",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteCustomerById = (data) =>
    this.authFetch({
      url: "customer/deleteCustomerById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
