import { BaseFetch } from "../main-model"
export default class DeviceTypeModel extends BaseFetch {
    getDeviceTypeBy = (data) =>
    this.authFetch({
      url: "devicetype/getDeviceTypeBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getDeviceTypeById = (data) =>
    this.authFetch({
      url: "devicetype/getDeviceTypeById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateDeviceTypeById = (data) =>
    this.authFetch({
      url: "devicetype/updateDeviceTypeById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertDeviceType = (data) =>
    this.authFetch({
      url: "devicetype/insertDeviceType",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteDeviceTypeById = (data) =>
    this.authFetch({
      url: "devicetype/deleteDeviceTypeById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
