import { BaseFetch } from "../main-model"
export default class PlanModel extends BaseFetch {
    getPlanBy = (data) =>
    this.authFetch({
      url: "plan/getPlanBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getPlanInputBy = (data) =>
    this.authFetch({
      url: "plan/getPlanInputBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getPlanById = (data) =>
    this.authFetch({
      url: "plan/getPlanById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updatePlanById = (data) =>
    this.authFetch({
      url: "plan/updatePlanById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertPlan = (data) =>
    this.authFetch({
      url: "plan/insertPlan",
      method: "POST",
      body: JSON.stringify(data),
    })
    deletePlanById = (data) =>
    this.authFetch({
      url: "plan/deletePlanById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
