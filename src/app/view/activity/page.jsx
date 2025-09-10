"use client"
import React, { useEffect, useState, useContext } from "react"
import { userContext } from "@/app/container/Content"
import { Card } from "primereact"
import { Row, Col, DynamicTable, ChartViewer } from "../../components/customComponent"
import { MaintenanceModel, AttachmentModel } from "../../models"
import ManageMaintenanceModal from "./components/maintenance-manage.modal"
import DetailSidebar from "./components/detail.sidebar"
import Swal from "sweetalert2"
import SideBar from "@/app/container/Drawer"
const maintenance_model = new MaintenanceModel()
const attachment_model = new AttachmentModel()
const Page = () => {
  const [state, setState] = useState({
    maintenance: [],
    activity: [],
    row: [],
    dataTableValue: [],
    showMaintenanceModal: false,
    loading: true,
    tableId: "",
    visibleRight: false,
    selectedProduct: "",
    dataTableValueDetail: [],
    showDetail: false,
  })
  const [context, setContext] = useState(useContext(userContext))
  const permission = context.PERMISSIONS[0]

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const maintenance = await maintenance_model.getMaintenanceBy()
    setState({
      ...state,
      maintenance: maintenance.data,
      loading: false,
      dataTableValue: {
        column: ["machine name", "Customer", "Status"],
        row: ["device_name", "customer_name", "maintenance_status"],
      },
      showMaintenanceModal: false,
    })
  }

  const Cardcomponent = (label, value, graph) => {
    return (
      <Col sm={6} md={3} className="">
        <Card
          className="w-full "
          style={{
            background: `linear-gradient(
              to bottom,
              #01327B 0%,
              #010B35 100%
            )`,
            // backgroundImage: "linear-gradient(#01327B, #010B35)",
          }}
          pt={{ content: { className: "p-0" }, body: { className: "p-0 pt-3 pb-3" } }}
        >
          <div className="h-auto align-items-center flex flex-column p-0">
            <label className="text-xs text-50 pb-6"> {label}</label>
            <label className="text-4xl text-50"> {value}</label>
            <label className="text-50 "> {graph}</label>
          </div>
        </Card>
      </Col>
    )
  }
  const setShowModal = (data) => {
    let { firstColumn, tableId } = data
    if (firstColumn === "maintenance_id") {
      setState({ ...state, showMaintenanceModal: true, tableId })
    }
  }
  const setDelete = (data) => {
    let { firstColumn, tableId } = data
    Swal.fire({
      title: "Are you sure ?",
      text: "",
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value && data) {
        let res
        let resAtt
        if (firstColumn === "maintenance_id") {
          res = await maintenance_model.deleteMaintenanceById({ maintenance_id: tableId })
          resAtt = await attachment_model.deleteAttachmentById({ ref_id: tableId })
        }
        if (res.require === true && resAtt.require === true) {
          Swal.fire({
            title: "Deleted !",
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then((v) => {
            fetchData()
          })
        } else {
          setState({ ...state, loading: false })
          Swal.fire({
            title: "Something went wrong !",
            text: "",
            icon: "error",
          })
        }
      }
    })
  }
  const header = (
    <div className="flex flex-wrap align-items-center justify-content-between gap-2">
      <span className="text-xl text-900 font-bold">Maintenance</span>
    </div>
  )
  return (
    <div>
      <label className="text-50">Activity</label>
      <Row>
        {Cardcomponent("Need service", 39, <ChartViewer data={[11, 43, 12, 33, 5, 39]} />)}
        {Cardcomponent("Customer", 6, <ChartViewer data={[15, 22, 53, 41, 15, 6]} />)}
        {Cardcomponent("Next month", 24, <ChartViewer data={[51, 62, 13, 24, 55, 24]} />)}
        {Cardcomponent("Backlog", 30, <ChartViewer data={[31, 42, 13, 24, 55, 30]} />)}
      </Row>
      <Row>
        <Card className="w-full p-2 mt-4 ">
          <DynamicTable
            data={state.maintenance}
            loading={state.loading}
            header={header}
            dataTableValue={state.dataTableValue}
            dataTableValueDetail={state.dataTableValueDetail}
            isUpdate={setShowModal}
            isDelete={setDelete}
            detail={({tableId}) => {
              setState({ ...state, showDetail: true ,tableId:tableId.data})
            }}
            canUpdate={permission.permission_update}
            canDelete={permission.permission_delete}
          />
        </Card>
      </Row>
      {state.showMaintenanceModal === true ? (
        <ManageMaintenanceModal
          id={state.tableId}
          isShow={state.showMaintenanceModal}
          onClose={() => setState({ ...state, showMaintenanceModal: false })}
          fetchData={() => fetchData()}
        />
      ) : null}
      {state.showDetail === true ? (
        <DetailSidebar id={state.tableId} isShow={state.showDetail} onClose={() => setState({ ...state, showDetail: false })} />
      ) : null}
    </div>
  )
}

export default Page
