import { BaseFetch } from "../main-model"
export default class DistrictsModel extends BaseFetch {
    getDistrictsBy = (data) =>
    this.authFetch({
      url: "districts/getDistrictsBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getDistrictsById = (data) =>
    this.authFetch({
      url: "districts/getDistrictsById",
      method: "POST",
      body: JSON.stringify(data),
    })
    getDistrictsByProvinceId = (data) =>
    this.authFetch({
      url: "districts/getDistrictsByProvinceId",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateDistrictsById = (data) =>
    this.authFetch({
      url: "districts/updateDistrictsById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertDistricts = (data) =>
    this.authFetch({
      url: "districts/insertDistricts",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteDistrictsById = (data) =>
    this.authFetch({
      url: "districts/deleteDistrictsById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
