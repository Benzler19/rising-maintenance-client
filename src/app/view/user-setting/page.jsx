"use client";
import React, { useEffect, useState, useRef ,useContext} from "react";
import { Card, Button, Toast } from "primereact";
import GROBAL from "@/app/GLOBAL";
import { Row, Col, Loading } from "../../components/customComponent";
import { userContext } from "@/app/container/Content";
import {
  BranchModel,
  DeviceModel,
  CustomerModel,
  RoleModel,
  UserModel,
} from "../../models";
import Dynamictable from "../../components/customComponent/dynamic-table";
import {
  BranchModal,
  ManageCustomerModal,
  ManageUserModal,
  PermissionManageModal,
} from "./components/";
import Swal from "sweetalert2";
import { Map, GoogleApiWrapper, Marker } from "google-maps-react";
import Image from "next/image";
const device_model = new DeviceModel();
const branch_model = new BranchModel();
const customer_model = new CustomerModel();
const role_model = new RoleModel();
const user_model = new UserModel();

const Page = (props) => {
  const selectedData = [
    branch_model.getBranchBy,
    customer_model.getCustomerBy,
    user_model.getUserBy,
    role_model.getRoleBy,
  ];

  const borderClass = "border-3 border-blue-400";
  const [checked, setChecked] = useState(0);
  const [isResetDataTableOpen, setIsResetDataTableOpen] = useState(false);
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
  });
  const toast = useRef(null);

  useEffect(() => {
    fetchData();
  }, [isResetDataTableOpen, state.selectedDataByNum]);
  const keys= ["branch_id","customer_id","user_id","role_id"]
  const fetchData = async () => {
    setState({ ...state, loading: true });
    const data = await selectedData[state.selectedDataByNum]();
    let count = await branch_model.getCountBy();
    const key = keys[state.selectedDataByNum];
    // const key = Object.keys(data.data[0]);
    setState({
      ...state,
      data: data.data,
      firstColumn: key[0],
      tableId: "",
      modal: false,
      count: count.data[0],
      loading: false,
    });
  
  };
  const loaderProp = ({ src }) => {
    return src;
  };
  const HideModal = () => {
    setState({ ...state, modal: false });
  };
  const saveData = () => {
    fetchData();
    setState({ ...state, modal: false });
  };
  const Cardcomponent = (label, img, value, num) => {
    return (
      <Col sm={4} md={3}>
        <Card
          onClick={() => {
            setState({ ...state, selectedDataByNum: num });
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
    );
  };
  const setShowModal = (data) => {
    setIsResetDataTableOpen(false);
    let { firstColumn, tableId } = data;
    setState({ ...state, tableId: tableId, modal: true });
  };
  const deleteData = async (tableId) => {
    const deleteModel = [
      branch_model.deleteBranchById,
      customer_model.deleteCustomerById,
      user_model.deleteUserById,
      role_model.deleteRoleById,
    ];
    return deleteModel[state.selectedDataByNum]({[keys[state.selectedDataByNum]]:tableId});
  };

  const setDelete = (data) => {
    let { firstColumn, tableId } = data;
    Swal.fire({
      title: "Are you sure ?",
      text: "Confirm to Delete it",
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value && data) {
        let res;
        res = await deleteData(tableId);
        if (res.require === true) {
          Swal.fire({
            title: "Deleted !",
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then((v) => {
            fetchData();
          });
        } else {
          Swal.fire({
            title: "Occured Error !",
            text: "Can't implement !",
            icon: "error",
          });
        }
      }
    });
  };
  const temp_header = ["Branch", "Customer", "User", "Permission"];
  const header = (
    <div className="flex flex-wrap align-items-center justify-content-between gap-2">
      <span className="text-xl text-900 font-bold">
        {temp_header[state.selectedDataByNum]}
      </span>
      {permission.permission_insert == 1 ? 
        <Button
        label="Add"
        className="h-1rem bg-cyan-400 outline-none shadow-none border-none"
        icon="pi pi-plus"
        raised
        onClick={() => {
          setShowModal({ firstColumn: state.firstColumn })
        }}
      />:null} 
    </div>
  );

  const dialogs = [
    <BranchModal
      key="1"
      id={state.tableId}
      isShow={state.modal}
      
      onClose={() => {
        HideModal();
      }}
      onSave={() => {
        saveData();
      }}
    />,
    <ManageCustomerModal
      key="2"
      id={state.tableId}
    
      isShow={state.modal}
      onClose={() => {
        HideModal();
      }}
      onSave={() => {
        saveData();
      }}
    />,
    <ManageUserModal
      key="6"
      id={state.tableId}
  
      isShow={state.modal}
      onClose={() => {
        HideModal();
      }}
      onSave={() => {
        saveData();
      }}
    />,
    <PermissionManageModal
      key="7"
      id={state.tableId}
      
      isShow={state.modal}
      onClose={() => {
        HideModal();
      }}
      onSave={() => {
        saveData();
      }}
    />,
  ];

  const setModal = (num) => {
    return dialogs[num];
  };
  const dataTableValue = [
    //1
    {
      column: ["Branch", "Address"],
      row: ["branch_name", "address_desc"],
    },
    //2
    {
      column: ["Customer", "Branch", "Tel.", "Email"],
      row: ["customer_name", "branch_name", "phone_number", "email"],
    },
    //3
    {
      column: ["User", "Firstname", "Lastname", "Grant", "Tel.", "Email"],
      row: ["username", "first_name", "last_name", "role_name", "tel", "email"],
    },
    {
      column: ["ชื่อสิทธิ์การใช้งาน"],
      row: ["role_name"],
    },
  ];
  const dataTableValueDetail = [
    {
      column: ["Branch", "Address"],
      row: ["branch_name", "address_desc"],
    },
    {
      column: ["Customer", "Branch", "Tel.", "Email"],
      row: ["customer_name", "branch_name", "phone_number", "email"],
    },
    {
      column: ["User", "Firstname", "Lastname", "Grant", "Tel.", "Email"],
      row: ["username", "first_name", "last_name", "role_name", "tel", "email"],
    },
    {
      column: ["ชื่อสิทธิ์การใช้งาน"],
      row: ["role_name"],
    },
  ];

  const {
    count_branch,
    count_customer,
    count_device,
    count_casescode,
    count_measuringpoint,
    count_user,
    count_role,
  } = state.count;

  return (
    <div>
      <Toast ref={toast} />
      <label className="text-50">User setting</label>

      <Row >
        {/* <div className="lg:col-3" /> */}
        {Cardcomponent("Branch", "/image/building.png", count_branch, 0)}
        {Cardcomponent(
          "Customer",
          "/image/public-relation.png",
          count_customer,
          1
        )}
        {Cardcomponent("User", "/image/User1.png", count_user, 2)}
        {Cardcomponent("Permission", "/image/permision.png", count_role, 3)}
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
  );
};

export default GoogleApiWrapper({
  apiKey: GROBAL.API.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
})(Page);
