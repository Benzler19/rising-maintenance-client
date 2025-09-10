import React, { useEffect, useState, useRef, useContext } from "react"
import { Dialog, InputText, Button, Checkbox, InputTextarea, Toast, Dropdown, FileUpload, Tooltip, Galleria } from "primereact"
import { Row, Col } from "../../../components/customComponent"
import { userContext } from "@/app/container/Content"
import { MaintenanceModel, DeviceModel, MeasuringPointModel, CasesCodeModel, BomModel, AttachmentModel, UploadModel } from "../../../models"
import GROBAL from "@/app/GLOBAL"
import Swal from "sweetalert2"
import Image from "next/image"
const maintenance_model = new MaintenanceModel()
const measureing_point_model = new MeasuringPointModel()
const bom_model = new BomModel()
const case_code_model = new CasesCodeModel()
const device_model = new DeviceModel()
const attachment_model = new AttachmentModel()
const upload_model = new UploadModel()
const ManageMaintenanceModal = (props) => {
  const [state, setState] = useState({
    site_name: "",
    loading: true,
    province: [],
    maintenance_id: "",
    maintenance_times: "",
    maintenance_description: "",
    maintenance_status: "",
    header: "",
    performance: "",
    measuringPoint: [],
    caseCode: [],
    bom: [],
    checklist: [],
    lubricant: 0,
    cleaning: 0,
    formData: [],
    imgData: [],
    files: [],
    check_ins: false,
    attachment: [],
    userContext: useContext(userContext),
  })

  useEffect(() => {
    fetchData()
  }, [props.isShow])
  const fetchData = async () => {
    let maintenance = await maintenance_model.getMaintenanceById({ maintenance_id: props.id })
    let measuringPoint = await measureing_point_model.getMeasuringPointInputBy({ maintenance_id: props.id })
    let checklist = await bom_model.getChecklistBy({ maintenance_id: props.id })
    let attachment = await attachment_model.getAttachmentByRefId({ ref_id: props.id })
    let imgData = []
    attachment.data?.map((item, idx) => {
      imgData.push({
        itemImageSrc: `${GROBAL.BASE_SERVER.URL}upload/getUpload/${item.base64}`,
        alt: `Description for Image ${idx + 1}`,
        title: `Title ${idx + 1}`,
      })
    })
    let device = await device_model.getDeviceBy()
    let caseCode = await case_code_model.getCasesCodeBy()
    let bom = await bom_model.getBomBy()
    let { maintenance_id, device_id, maintenance_times, maintenance_description, maintenance_status, lubricant, cleaning, performance } =
      maintenance.data[0] || {}
    setState({
      ...state,
      imgData,
      checklist: checklist.data,
      lubricant: lubricant === 1 ? true : false,
      cleaning: cleaning === 1 ? true : false,
      performance,
      attachment: attachment.data,
      device: device.data,
      maintenance_id,
      device_id,
      maintenance_times,
      maintenance_description,
      maintenance_status,
      header: maintenance.data.length > 0 ? "Update Maintenance" : "Add maintenance",
      check_ins: maintenance.data.length > 0 ? true : false,
      measuringPoint: measuringPoint.data,
      caseCode: caseCode.data,
      bom: bom.data,
      loading: false,
    })
  }
  const loaderProp = ({ src }) => {
    return src
  }
  const toast = useRef(null)

  const _onSubmit = () => {
    const dataObject = {
      mp_list: state.measuringPoint,
      checklist: state.checklist,
      maintenance_id: state.maintenance_id,
      device_id: state.device_id,
      maintenance_description: state.maintenance_description,
      attachment:
        state.attachment.length === 0
          ? state.imgData.map((item) => ({
              base64: item.name,
              user_id: state.userContext.first_name,
              ref_id: state.maintenance_id,
            }))
          : [],
      performance: state.performance,
      cleaning: state.cleaning,
      lubricant: state.lubricant,
      technician: state.userContext.USER.first_name,
    }
    if (checkSubmit()) {
      Swal.fire({
        title: "คุณแน่ใจหรือไม่ ?",
        icon: "warning",
        showCancelButton: true,
      }).then(async ({ value }) => {
        if (value) {
          let res
          let res_att
          if (state.check_ins != 0) {
            res = await maintenance_model.updateMaintenanceListBy(dataObject)
            res_att = await upload_model.insertUpload(state.formData)
          }
          if (res.require && res_att.require) {
            Swal.fire({
              title: state.check_ins === 0 ? "เพิ่มรายการแล้ว !" : "แก้ไขรายการแล้ว !",
              text: "",
              icon: "success",
              showConfirmButton: false,
              timer: 2000,
            }).then((v) => {
              props.fetchData()
              handleClose()
            })
          } else {
            setState({ ...state, loading: false })
            Swal.fire({
              title: "เกิดข้อผิดพลาด !",
              text: "ไม่สามารถดำเนินการได้ !",
              icon: "error",
            })
          }
        }
      })
    }
  }
  const checkSubmit = () => {
    if (state.device_id == "" || state.device_id == undefined) {
      toast.current.show({ severity: "warn", summary: "Incorrect Data", detail: "please select the device", life: 3000 })
      return false
    }
    if (state.performance == "" || state.performance == undefined) {
      toast.current.show({ severity: "warn", summary: "Incorrect Data", detail: "please enter performance", life: 3000 })
      return false
    } else return true
  }
  const handleChecklist = (name, e, idx) => {
    let { checklist } = state
    checklist[idx][name] = e
    setState({ ...state, checklist })
  }

  const handleAdd = (name, e, idx) => {
    let { checklist } = state
    checklist.push({
      run_id: checklist.length === 0 ? checklist.length + 1 : parseInt(checklist[checklist.length - 1]["run_id"]) + 1,
      bom_id: "",
      case_id: "",
      root_case: "",
      activity: "",
      remark: "",
      extra_cost: "",
    })
    setState({ ...state, checklist })
  }

  const handleDelete = (idx) => {
    let { checklist } = state
    checklist.splice(idx, 1)
    setState({ ...state, checklist })
  }
  const handleClose = () => props.onClose()

  const handleMeasuringPoint = (name, e, idx) => {
    const { measuringPoint } = state
    measuringPoint[idx][name] = e
    setState({ ...state, measuringPoint })
  }
  const onTemplateSelect = (e) => {
    let files = e.files
    const formData = new FormData()
    let imgData = []
    files.forEach((item) => {
      const newName = Math.floor(Math.random() * 50000) + "-" + item.name
      formData.append("file", item, encodeURIComponent(newName))
      imgData.push({ itemImageSrc: item.objectURL, thumbnailImageSrc: item.objectURL, name: newName })
    })
    setState({ ...state, files, formData, imgData })
  }
  const onTemplateRemove = (e) => {
    let { files } = state
    let index = state.files.findIndex((item) => item.name == e.file.name)
    files.splice(index, 1)
    const formData = new FormData()
    let imgData = []
    files.forEach((item) => {
      formData.append("file", item, encodeURIComponent(newName))
      imgData.push({ itemImageSrc: item.objectURL, thumbnailImageSrc: item.objectURL, name: newName })
    })
    setState({ ...state, files, formData, imgData })
  }

  return (
    <>
      <Toast ref={toast} />
      <Dialog
        header={state.header}
        visible={props.isShow}
        style={{ width: "180vh", height: "80vh" }}
        onHide={() => handleClose()}
        draggable={false}
        footer={() => (
          <>
            <Button
              className="h-2rem bg-indigo-900"
              label="Submit"
              icon="pi pi-check"
              onClick={() => {
                _onSubmit()
              }}
            />
            <Button className="border-black-alpha-70 text-900 h-2rem" label="Cancel" icon="pi pi-times" outlined onClick={handleClose} />
          </>
        )}
      >
        {state.attachment.length > 0 ? (
          <Row>
            <Col md={12} sm={12}>
              <div className="justify-content-center flex">
                <Galleria
                  value={state.imgData}
                  responsiveOptions={[
                    {
                      breakpoint: "991px",
                      numVisible: 4,
                    },
                    {
                      breakpoint: "767px",
                      numVisible: 3,
                    },
                    {
                      breakpoint: "575px",
                      numVisible: 1,
                    },
                  ]}
                  numVisible={5}
                  item={(item) => {
                    return (
                      <Image
                        className="w-full"
                        src={item.itemImageSrc}
                        alt={item.alt}
                        width={640}
                        height={400}
                        loader={loaderProp}
                        style={{ width: "100%" }}
                        unoptimized
                      />
                    )
                  }}
                  thumbnail={(item) => {
                    return (
                      <Image
                        className="w-full "
                        src={item.itemImageSrc}
                        alt={item.alt}
                        width={50}
                        height={50}
                        loader={loaderProp}
                        style={{ width: "100%" }}
                        unoptimized
                      />
                    )
                  }}
                />
              </div>
            </Col>
          </Row>
        ) : null}
        {state.attachment.length <= 0 ? (
          <Row>
            <Col md={12} sm={12}>
              <div>
                <Tooltip target=".custom-choose-btn" content="Choose" position="bottom" />
                <FileUpload
                  multiple
                  accept="image/*"
                  maxFileSize={1000000}
                  onSelect={onTemplateSelect}
                  onRemove={onTemplateRemove}
                  itemTemplate={(file, props) => {
                    return (
                      <div className="flex align-items-center flex-wrap">
                        <div className="flex align-items-center" style={{ width: "40%" }}>
                          <img alt={file.name} role="presentation" src={file.objectURL} width={100} />
                        </div>
                        <Button
                          type="button"
                          icon="pi pi-times"
                          className="p-button-outlined p-button-rounded p-button-danger ml-auto"
                          onClick={(e) => {
                            props.onRemove && props.onRemove()
                          }}
                        />
                      </div>
                    )
                  }}
                  emptyTemplate={
                    <div className="flex align-items-center flex-column">
                      <i
                        className="pi pi-image mt-3 p-5"
                        style={{
                          fontSize: "5em",
                          borderRadius: "50%",
                          backgroundColor: "var(--surface-b)",
                          color: "var(--surface-d)",
                        }}
                      ></i>
                      <span
                        style={{
                          fontSize: "1.2em",
                          color: "var(--text-color-secondary)",
                        }}
                        className="my-5"
                      >
                        Drag and Drop Image Here
                      </span>
                    </div>
                  }
                  chooseOptions={{ icon: "pi pi-fw pi-images", iconOnly: true, className: "custom-choose-btn p-button-rounded p-button-outlined" }}
                  uploadOptions={{
                    className: "hidden",
                  }}
                  cancelOptions={{
                    className: "hidden",
                  }}
                />
              </div>
            </Col>
          </Row>
        ) : null}
        <Row>
          <Col md={3}>
            <label>Device</label>
            <Dropdown
              value={state.device_id}
              className=" h-2rem w-full "
              options={state.device}
              optionLabel="device_name"
              pt={{ input: { className: "p-0 m-auto text-center  " } }}
              onChange={(e) => setState({ ...state, device_id: e.target.value })}
              optionValue="device_id"
              placeholder="select-device "
              filter
            />
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <label>Measure point</label>
            {state.measuringPoint.map((item, index) => {
              return (
                <div key={index} className="field ">
                  <label>{item.measuring_point_name}</label>
                  <InputText
                    id={item.measuring_point_name}
                    className="p-inputtext-sm w-full "
                    value={item.mp_value || ""}
                    onChange={(e) => handleMeasuringPoint("mp_value", e.target.value, index)}
                  />
                  {state.submit && !item.measuring_point_name && <small className="p-error">โปรดกรอกข้อมูลฟิลด์นี้</small>}
                </div>
              )
            })}
            <div className="field">
              <label>Performance %</label>
              <InputText
                id={state.performance}
                className="p-inputtext-sm w-full "
                value={state.performance || ""}
                onChange={(e) => setState({ ...state, performance: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Remark </label>
              <InputTextarea
                id="maintenance_description"
                className="p-inputtext-sm w-full "
                value={state.maintenance_description || ""}
                onChange={(e) => setState({ ...state, maintenance_description: e.target.value })}
              />
            </div>
          </Col>

          <div className="w-full md:w-1"></div>

          <Col md={5}>
            <label>PM</label>
            <div className="flex flex-column gap-3 pt-3">
              <div className="flex align-items-center">
                <Checkbox onChange={() => setState({ ...state, cleaning: !state.cleaning })} checked={state.cleaning} />
                <label htmlFor="ingredient1" className="ml-2">
                  Cleaning
                </label>
              </div>
              <div className="flex align-items-center">
                <Checkbox onChange={() => setState({ ...state, lubricant: !state.lubricant })} checked={state.lubricant} />
                <label htmlFor="ingredient1" className="ml-2">
                  Lubricant
                </label>
              </div>
            </div>
          </Col>
        </Row>
        <style>{`table {
  border: 1px solid #ccc;
  border-collapse: collapse;
  margin: 0;
  padding: 0;
  width: 100%;
  table-layout: fixed;
}

table caption {
  font-size: 1.5em;
  margin: .5em 0 .75em;
}

table tr {
  background-color: #f8f8f8;
  border: 1px solid #ddd;
  padding: .35em;
  justify-content: space-between !important;
}

table th,
table td {
  padding: .625em;
  text-align: center;
  justify-content: space-between !important;
}

table th {
  font-size: .85em;
  letter-spacing: .1em;
  text-transform: uppercase;
  justify-content: space-between !important;
}

@media screen and (max-width: 600px) {
  table {
    border: 0;
  }

  table caption {
    font-size: 1.3em;
  }
  
  table thead {
    border: none;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    width: 1px;
  }
  
  table tr {
    border-bottom: 3px solid #ddd;
    display: block;
    margin-bottom: .625em;
  }
  
  table td {
    border-bottom: 1px solid #ddd;
    display: block;
    font-size: .8em;
    text-align: right;
  }
  
  table td::before {
    /*
    * aria-label has no advantage, it won't be read inside a table
    content: attr(aria-label);
    */
    content: attr(data-label);
    float: left;
    font-weight: bold;
    text-transform: uppercase;
  }
  
  table td:last-child {
    border-bottom: 0;
  }
}`}</style>
        <Row>
          <Col md={12}>
            <div className="flex flex-column overflow-x-auto">
              <div className="flex">
                <label>M/C List </label>
                <Button
                  onClick={handleAdd}
                  className="h-1rem w-1rem ml-3"
                  icon={<i className="pi pi-plus" style={{ fontSize: "1rem" }} />}
                  severity="primary"
                  text
                />
              </div>
              <table className="  w-full">
                <thead>
                  <tr>
                    <th></th>
                    <th scope="col">Part</th>
                    <th scope="col">Case code</th>
                    <th scope="col">Root case</th>
                    <th scope="col">Activity</th>
                    <th scope="col">Remark</th>
                    <th scope="col">Extra cost</th>
                  </tr>
                </thead>
                <tbody>
                  {state.checklist.map((item, idx) => {
                    return (
                      <tr key={idx}>
                        <td>
                          <Button
                            className="h-1rem w-1rem text-xs"
                            icon={<i className="pi pi-times" style={{ fontSize: "0.6rem" }} />}
                            severity="secondary"
                            onClick={() => handleDelete(idx)}
                            text
                          />
                        </td>
                        <td data-label="Part">
                          <Dropdown
                            value={item.bom_id}
                            className=" h-2rem  border-none  lg:w-full "
                            options={state.bom}
                            optionLabel="bom_part_name"
                            pt={{ input: { className: "p-0 m-auto text-center  " } }}
                            onChange={(e) => handleChecklist("bom_id", e.target.value, idx)}
                            optionValue="bom_id"
                            placeholder=""
                          />
                        </td>
                        <td data-label="Case Code">
                          <Dropdown
                            value={item.case_id}
                            className=" h-2rem lg:w-full border-none p-0 m-0"
                            options={state.caseCode}
                            pt={{ input: { className: "p-0 m-auto text-center  " } }}
                            onChange={(e) => handleChecklist("case_id", e.target.value, idx)}
                            optionLabel="case_desc"
                            optionValue="case_id"
                            placeholder="select-code "
                          />
                        </td>
                        <td data-label="Root Case">
                          <input
                            value={item.root_case || ""}
                            type="text"
                            className="border-none lg:w-full text-center"
                            onChange={(e) => handleChecklist("root_case", e.target.value, idx)}
                          />
                        </td>
                        <td data-label="Activity">
                          <input
                            value={item.activity || ""}
                            type="text"
                            className="border-none lg:w-full text-center"
                            onChange={(e) => handleChecklist("activity", e.target.value, idx)}
                          />
                        </td>
                        <td data-label="Remark">
                          <input
                            value={item.remark || ""}
                            type="text"
                            className="border-none lg:w-full text-center"
                            onChange={(e) => handleChecklist("remark", e.target.value, idx)}
                          />
                        </td>
                        <td data-label="Extra cost">
                          <input
                            value={item.extra_cost || ""}
                            type="text"
                            className="border-none lg:w-full text-center"
                            onChange={(e) => handleChecklist("extra_cost", e.target.value, idx)}
                          />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Col>
        </Row>
      </Dialog>
    </>
  )
}

export default ManageMaintenanceModal
