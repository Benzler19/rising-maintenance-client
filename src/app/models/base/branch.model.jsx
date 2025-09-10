import { BaseFetch } from "../main-model"
export default class BranchModel extends BaseFetch {
    getBranchBy = (data) =>
    this.authFetch({
      url: "branch/getBranchBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getBranchById = (data) =>
    this.authFetch({
      url: "branch/getBranchById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateBranchById = (data) =>
    this.authFetch({
      url: "branch/updateBranchById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertBranch = (data) =>
    this.authFetch({
      url: "branch/insertBranch",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteBranchById = (data) =>
    this.authFetch({
      url: "branch/deleteBranchById",
      method: "POST",
      body: JSON.stringify(data),
    })
    getCountBy = (data) =>
    this.authFetch({
      url: "branch/getCountBy",
      method: "POST",
      body: JSON.stringify(data),
    })
}
