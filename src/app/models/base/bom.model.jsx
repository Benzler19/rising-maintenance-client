import { BaseFetch } from "../main-model"
export default class BomModel extends BaseFetch {
    getBomBy = (data) =>
    this.authFetch({
      url: "bom/getBomBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getBomById = (data) =>
    this.authFetch({
      url: "bom/getBomById",
      method: "POST",
      body: JSON.stringify(data),
    })
    getChecklistBy = (data) =>
    this.authFetch({
      url: "bom/getChecklistBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateBomById = (data) =>
    this.authFetch({
      url: "bom/updateBomById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertBom = (data) =>
    this.authFetch({
      url: "bom/insertBom",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteBomById = (data) =>
    this.authFetch({
      url: "bom/deleteBomById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
