"use client"
import React, { useEffect, useState, useRef, useContext } from "react"
import { Card, Button, Toast } from "primereact"
import GROBAL from "@/app/GLOBAL"
import { userContext } from "@/app/container/Content"
import { Row, Col, Loading } from "../../components/customComponent"
import { BranchModel, DeviceModel, CasesCodeModel, MeasuringPointModel, AttachmentModel, BomModel,MaintenanceModel, DeviceTypeModel  ,PlanModel} from "../../models"
import Dynamictable from "../../components/customComponent/dynamic-table"
import { CasesCodeModal, DeviceModal, MeasuringPointModal, BomModal, DeviceTypeModal , PlanModal } from "./components"
import Swal from "sweetalert2"
import { Map, GoogleApiWrapper, Marker } from "google-maps-react"
import Image from "next/image"
import { Tune } from "@mui/icons-material"
const device_model = new DeviceModel()
const branch_model = new BranchModel()
const casescode_model = new CasesCodeModel()
const measuring_point_model = new MeasuringPointModel()
const attachment_model = new AttachmentModel()
const bom_model = new BomModel()
const device_type_model = new DeviceTypeModel()
const maintenance_model = new MaintenanceModel()
const plan_model = new PlanModel()


const Page = (props) => {
  const selectedData = [
    device_model.getDeviceBy,
    casescode_model.getCasesCodeBy,
    measuring_point_model.getMeasuringPointBy,
    bom_model.getBomBy,
    device_type_model.getDeviceTypeBy,
    plan_model.getPlanBy,
  ]
  const loaderProp = ({ src }) => {
    return src
  }

  const borderClass = "border-3 border-blue-400"
  const [checked, setChecked] = useState(0)
  const [isResetDataTableOpen, setIsResetDataTableOpen] = useState(false)
  const [isMount,setIsMount] = useState(false)
  const [count,setCount] = useState([])
  const [context,setContext] = useState(useContext(userContext));
  const permission = context.PERMISSIONS[0]

  const [state, setState] = useState({
    data: null,
    tableId: null,
    firstColumn: "",
    count: [],
    selectedDataByNum: 0,
    dataTableValue: [],
    dataTableValueDetail: [],
    modal: false,
    loading: true,
  })
  const toast = useRef(null)

  useEffect(() => {
    fetchData()
  }, [isResetDataTableOpen, state.selectedDataByNum])

  useEffect(()=>{
    getCount()
  },[])
  //primary key ของแต่ละ ฐานข้อมูล
  const keys = ["device_id", "case_id", "measuring_point_id", "bom_id", "device_type_id","plan_id"]
  const fetchData = async () => {
    setState({ ...state, loading: true })
    const data = await selectedData[state.selectedDataByNum]()
    const key = keys[state.selectedDataByNum]
      setState({
        ...state,
        data: data.data,
        firstColumn: key[0],
        tableId: "",
        modal: false,
        loading: false,
      })
    
    // const key = Object.keys(data.data[0])
    
  
  }

  const getCount = async () =>{
    let count = await branch_model.getCountBy()
    setCount(count.data[0])
  }
  const HideModal = () => {
    setState({ ...state, modal: false })
  }
  const saveData = () => {
    fetchData()
    getCount()
    setState({ ...state, modal: false })
  }
  const Cardcomponent = (label, img, value, num) => {
    return (
      <Col sm={4} md={2}>
        <Card
          onClick={() => {
            setState({ ...state, selectedDataByNum: num })
          }}
          className={`${state.selectedDataByNum == num ? borderClass : null}`}
          style={{
            background: `linear-gradient(
              to bottom,
              #01327B 0%,
              #010B35 100%
            )`,
          }}
          pt={{
            content: { className: "p-0" },
            body: { className: "p-0 pt-3 pb-3" },
          }}
        >
          <div className="h-auto align-items-center flex flex-column p-0">
            <label className="text-xs text-50 pb-3"> {label}</label>
            <Image
              src={img}
              width={100}
              height={100}
              alt=""
              className="pb-3"
              loader={loaderProp}
              unoptimized
              priority
              style={{ width: "auto", height: "100" }}
            />
            <label className="text-50 "> {value}</label>
          </div>
        </Card>
      </Col>
    )
  }
  const setShowModal = (data) => {

    setIsResetDataTableOpen(false)
    let { firstColumn, tableId } = data
    setState({ ...state, tableId: tableId, modal: true })
  }
  const deleteData = async (tableId) => {
    const deleteModel = [
      device_model.deleteDeviceById,
      casescode_model.deleteCasesCodeById,
      measuring_point_model.deleteMeasuringPointById,
      bom_model.deleteBomById,
      device_type_model.deleteDeviceTypeById,
      plan_model.deletePlanById,
    ]
    return deleteModel[state.selectedDataByNum]({[keys[state.selectedDataByNum]]:tableId});
  }

  const setDelete = (data) => {
    let { firstColumn, tableId } = data
    Swal.fire({
      title: "Are you sure ?",
      text: "Confirm to Delete it",
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value && data) {
        let res
        res = await deleteData(tableId)
        if (res.require === true) {
          Swal.fire({
            title: "Deleted !",
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then((v) => {
            getCount()
            fetchData()
          })
        } else {
          Swal.fire({
            title: "Occured Error !",
            text: "Can't implement !",
            icon: "error",
          })
        }
      }
    })
  }
  const temp_header = ["Machine", "Cases Code", "Measuring Point", "Bom", "Device Type" , "Plan"]
  const header = (
    <div className="flex flex-wrap align-items-center justify-content-between gap-2">
      <span className="text-xl text-900 font-bold">{temp_header[state.selectedDataByNum]}</span>
      {permission.permission_insert?<Button
        label="Add"
        className="h-1rem bg-cyan-400 outline-none shadow-none border-none"
        icon="pi pi-plus"
        raised
        onClick={() => {
          setShowModal({ firstColumn: state.firstColumn })
        }}
      />:null} 
    </div>
  )

  const dialogs = [
    <DeviceModal
      key="3"
      id={state.tableId}
      isShow={state.modal}
      
      onClose={() => {
        HideModal()
      }}
      onSave={() => {
        saveData()
      }}
    />,
    <CasesCodeModal
      key="4"
      id={state.tableId}
      isShow={state.modal}
      onClose={() => {
        HideModal()
      }}
      onSave={() => {
        saveData()
      }}
    />,
    <MeasuringPointModal
      key="5"
      id={state.tableId}
      isShow={state.modal}
      onClose={() => {
        HideModal()
      }}
      onSave={() => {
        saveData()
      }}
    />,
    <BomModal
      key="5"
      id={state.tableId}
      isShow={state.modal}
      onClose={() => {
        HideModal()
      }}
      onSave={() => {
        saveData()
      }}
    />,
    <DeviceTypeModal
      key="5"
      id={state.tableId}
      isShow={state.modal}
   
      onClose={() => {
        HideModal()
      }}
      onSave={() => {
        saveData()
      }}
    />,
    <PlanModal
    key="5"
    id={state.tableId}
    isShow={state.modal}
    onClose={() => {
      HideModal()
    }}
    onSave={() => {
      saveData()
    }}
  />,
  ]

  const setModal = (num) => {
    return dialogs[num]
  }
  const dataTableValue = [
    //1
    {
      column: ["Customer", "Machine", "Brand", "Model", "Size"],
      row: ["customer_name", "device_name", "brand", "Model", "size"],
    },
    //2
    {
      column: ["Cases Code", "Description"],
      row: ["case_runno", "case_desc"],
    },
    //3
    {
      column: ["Runno", "Point"],
      row: ["measuring_point_runno", "measuring_point_name"],
    },
    {
      column: ["Code", "No"],
      row: ["bom_code", "bom_no"],
    },
    {
      column: ["Name"],
      row: ["device_type_name"],
    },
    {
      column: ["Customer","Date","Status"],
      row: ["customer_name","date","status"],
    },
  ]
  const dataTableValueDetail = [
    {
      column: ["Customer", "Machine", "Brand", "Model", "Size"],
      row: ["customer_name", "device_name", "brand", "Model", "size"],
    },
    {
      column: ["Cases Code", "Description"],
      row: ["case_runno", "case_desc"],
    },
    {
      column: ["Runno", "Point"],
      row: ["measuring_point_runno", "measuring_point_name"],
    },
    {
      column: ["Code", "No"],
      row: ["bom_code", "bom_no"],
    },
    {
      column: ["Name"],
      row: ["device_type_name"],
    },
    {
      column: ["Device","Date","Status"],
      row: ["device_name","date","status"],
    },
  ]

  const { count_device, count_casescode, count_measuringpoint, count_bom, count_device_type,count_maintenance,count_plan } = count

  return (
    <div>
      <Toast ref={toast} />
      <label className="text-50">System setting</label>
      <Row>
        {Cardcomponent("Machine", "/image/manufacturing.png", count_device, 0)}
        {Cardcomponent("Casses Code", "/image/test-cases.png", count_casescode, 1)}
        {Cardcomponent("Measuring point", "/image/design.png", count_measuringpoint, 2)}
        {Cardcomponent("Bom", "/image/bom.png", count_bom, 3)}
        {Cardcomponent("DeviceType", "/image/devicetype.png", count_device_type, 4)}
        {Cardcomponent("Plan", "/image/plan.png", count_plan, 5)}
      </Row>
      <Row>
        <Card className="w-full p-2 mt-4 ">
          <Dynamictable
            loading={state.loading}
            data={state.data}
            header={header}
            dataTableValue={dataTableValue[state.selectedDataByNum]}
            dataTableValueDetail={dataTableValueDetail[state.selectedDataByNum]}
            isUpdate={setShowModal}
            isDelete={setDelete}
            canUpdate={permission.permission_update}
            canDelete={permission.permission_delete}
          ></Dynamictable>
        </Card>
      </Row>
      <div>{setModal(state.selectedDataByNum)}</div>
    </div>
  )
}

export default GoogleApiWrapper({
  apiKey: GROBAL.API.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
})(Page)
