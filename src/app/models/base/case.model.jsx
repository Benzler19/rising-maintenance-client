import { BaseFetch } from "../main-model"
export default class CasesCodeModel extends BaseFetch {
    getCasesCodeBy = (data) =>
    this.authFetch({
      url: "casescode/getCasesCodeBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getCasesCodeById = (data) =>
    this.authFetch({
      url: "casescode/getCasesCodeById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateCasesCodeById = (data) =>
    this.authFetch({
      url: "casescode/updateCasesCodeById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertCasesCode = (data) =>
    this.authFetch({
      url: "casescode/insertCasesCode",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteCasesCodeById = (data) =>
    this.authFetch({
      url: "casescode/deleteCasesCodeById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
