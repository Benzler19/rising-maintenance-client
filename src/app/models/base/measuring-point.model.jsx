import { BaseFetch } from "../main-model"
export default class MeasuringPointModel extends BaseFetch {
    getMeasuringPointBy = (data) =>
    this.authFetch({
      url: "measuringpoint/getMeasuringPointBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getMeasuringPointInputBy = (data) =>
    this.authFetch({
      url: "measuringpoint/getMeasuringPointInputBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getMeasuringPointById = (data) =>
    this.authFetch({
      url: "measuringpoint/getMeasuringPointById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateMeasuringPointById = (data) =>
    this.authFetch({
      url: "measuringpoint/updateMeasuringPointById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertMeasuringPoint = (data) =>
    this.authFetch({
      url: "measuringpoint/insertMeasuringPoint",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteMeasuringPointById = (data) =>
    this.authFetch({
      url: "measuringpoint/deleteMeasuringPointById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
