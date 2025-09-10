import { BaseFetch } from "../main-model"
export default class SubDistrictsModel extends BaseFetch {
    getSubDistrictsBy = (data) =>
    this.authFetch({
      url: "subdistricts/getSubDistrictsBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getSubDistrictsById = (data) =>
    this.authFetch({
      url: "subdistricts/getSubDistrictsById",
      method: "POST",
      body: JSON.stringify(data),
    })
    getSubDistrictsByDistrictId = (data) =>
    this.authFetch({
      url: "subdistricts/getSubDistrictsByDistrictId",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateSubDistrictsById = (data) =>
    this.authFetch({
      url: "subdistricts/updateSubDistrictsById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertSubDistricts = (data) =>
    this.authFetch({
      url: "subdistricts/insertSubDistricts",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteSubDistrictsById = (data) =>
    this.authFetch({
      url: "subdistricts/deleteSubDistrictsById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
