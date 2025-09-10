import { BaseFetch } from "../main-model"
export default class MaintenanceModel extends BaseFetch {
    getMaintenanceBy = (data) =>
    this.authFetch({
      url: "maintenance/getMaintenanceBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getMaintenanceById = (data) =>
    this.authFetch({
      url: "maintenance/getMaintenanceById",
      method: "POST",
      body: JSON.stringify(data),
    })
    getMaintenanceByPlanId = (data) =>
    this.authFetch({
      url: "maintenance/getMaintenanceByPlanId",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateMaintenanceById = (data) =>
    this.authFetch({
      url: "maintenance/updateMaintenanceById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateMaintenanceListBy = (data) =>
    this.authFetch({
      url: "maintenance/updateMaintenanceListBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertMaintenance = (data) =>
    this.authFetch({
      url: "maintenance/insertMaintenance",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteMaintenanceById = (data) =>
    this.authFetch({
      url: "maintenance/deleteMaintenanceById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
