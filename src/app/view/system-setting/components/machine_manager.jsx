import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  Dropdown,
  Dialog,
  Toast,
  InputText,
  Button,
  InputTextarea,
  FileUpload,
} from "primereact";
import { Row, Col, Enum, Loading } from "../../../components/customComponent";
import {
  DeviceModel,
  ProvincesModel,
  DistrictsModel,
  SubDistrictsModel,
  BranchModel,
  CustomerModel,
} from "../../../models";
import Swal from "sweetalert2";
import Resizer from "react-image-file-resizer";

const sequence = Enum.sequence;
const deviceStatus = Enum.deviceStatus;
const branch_model = new BranchModel();
const device_model = new DeviceModel();
const customer_model = new CustomerModel();
const DeviceModal = (props) => {
  const toast = useRef(null);
  const [state, setState] = useState({
    customer: [],
    branch: [],
    device_id: "",
    device_name: "",
    customer_id: "",
    device_status: 0,
    update_by: "",
    update_date: "",
    create_by: "",
    create_date: "",
    Model: "",
    brand: "",
    size: "",
    sequence_id: "",
    branch_id: "",
    loading: true,
    submit: false,
    base64String: "",
    nameImg: "",
  });

  useEffect(() => {
    fetchData();
  }, [props.isShow]);

  const fetchData = async () => {  
    if(props.isShow){
    
    let branch = await branch_model.getBranchBy();
    let customer = await customer_model.getCustomerBy();
    let device = await device_model.getDeviceById({ device_id: props.id });

    let {
      device_id,
      device_name,
      customer_id,
      device_status,
      update_by,
      update_date,
      create_by,
      create_date,
      Model,
      brand,
      size,
      sequence_id,
      branch_id,
      branch_name,
      base64,
    } = device.data[0] || {};
    setState({
      device_id,
      device_name,
      customer_id,
      device_status,
      update_by,
      update_date,
      create_by,
      create_date,
      Model,
      brand,
      size,
      sequence_id,
      branch_id,
      branch_name,
      base64String: base64,
      isUpdate: device.data.length > 0 ? true : false,
      customer: customer.data,
      branch: branch.data,
      loading: false,
    });
  }
};

  const _onSubmit = () => {
    let {
      device_id,
      device_name,
      customer_id,
      device_status,
      update_by,
      update_date,
      create_by,
      create_date,
      Model,
      brand,
      size,
      sequence_id,
      branch_id,
      base64String,
    } = state;
    const dataObject = {
      device_id,
      device_name,
      customer_id,
      device_status,
      update_by,
      update_date,
      create_by,
      create_date,
      Model,
      brand,
      size,
      sequence_id,
      branch_id,
      base64String,
    };
    Swal.fire({
      title: "Are you sure ?",
      icon: "warning",
      showCancelButton: true,
    }).then(async (value) => {
      setState({ ...state, submit: true });
      if (
        value.isConfirmed &&
        device_name &&
        customer_id &&
        device_status &&
        Model &&
        brand &&
        size &&
        sequence_id &&
        branch_id
      ) {
        let res;
        state.isUpdate
          ? (res = await device_model.updateDeviceById(dataObject))
          : (res = await device_model.insertDevice(dataObject));
        if (res.require) {
          handleSubmit();
          Swal.fire({
            title: state.isUpdate ? "Updated !" : "Added !",
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then((v) => {
            setState({ ...state, submit: false });
          });
        } else {
          setState({ ...state, loading: false });
          Swal.fire({
            title: "Occured Error!",
            text: "Can't implement !",
            icon: "error",
          });
        }
      } else if (value.isDismissed) {
        setState({ ...state, submit: false });
      } else {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "requiredata",
          life: 3000,
        });
      }
    });
  };
  const handleClose = () => {
    setState({ ...state, nameImg: "" });
    props.onClose();
  };
  const handleSubmit = () => {
    props.onSave();
  };
  const branchDialogFooter = (
    <React.Fragment>
      <Button
        className="h-2rem bg-indigo-900"
        label="Submit"
        icon="pi pi-check"
        onClick={() => {
          _onSubmit();
        }}
      />
      <Button
        className="border-black-alpha-70 text-900 h-2rem"
        label="Cancel"
        icon="pi pi-times"
        outlined
        onClick={handleClose}
      />
    </React.Fragment>
  );
  const resizeFile = (event) =>
    new Promise((resolve) => {
      if (
        event.target != "" &&
        event.target != null &&
        event.target.files[0] != "" &&
        event.target.files[0] != null
      ) {
        const file = event.target.files[0];
        Resizer.imageFileResizer(
          file,
          300,
          300,
          "JPEG",
          100,
          0,
          (uri) => {
            setState({
              ...state,
              base64String: uri,
              nameImg: event.target.files[0].name,
            });
            resolve(uri);
          },
          "base64"
        );
      } else {
        setState({
          ...state,
          base64String: "",
          nameImg: "",
        });
      }
    });
  return (
    <>
      {/* <Loading show={state.loading} /> */}
      <Toast ref={toast} />
      {!state.loading ? (
        <Dialog
          style={{ width: "60%" }}
          visible={props.isShow}
          breakpoints={{ "620px": { width: "10%" } }}
            header={state.isUpdate ? "Update Machine" : "Add Machine"}
          modal
          className="p-fluid"
          footer={branchDialogFooter}
          onHide={handleClose}
          draggable={false}
        >
          <div>
            <Row>
              <Col md={6}>
                <div className="field">
                  <label className="font-bold">
                    Customer
                  </label>
                  <Dropdown
                    value={state.customer_id}
                    style={{ hieght: "2.5rem" }}
                    className="p-inputtext-sm w-full "
                    onChange={(e) => {
                      setState({ ...state, customer_id: e.target.value });
                      // onSelectedSubDistrict(e.target.value);
                    }}
                    optionValue="customer_id"
                    options={state.customer}
                    optionLabel="customer_name"
                    placeholder="customer"
                    filter
                  />
                  {state.submit && !state.customer_id && (
                    <small className="p-error">require</small>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="device_name" className="font-bold">
                    Machine Name
                  </label>
                  <InputText
                    id="device_name"
                    style={{ hieght: "2.5rem" }}
                    className="p-inputtext-sm w-full "
                    value={state.device_name || ""}
                    onChange={(e) => {
                      setState({ ...state, device_name: e.target.value });
                    }}
                  />
                  {state.submit && !state.device_name && (
                    <small className="p-error">require</small>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="Model" className="font-bold">
                    Model
                  </label>
                  <InputText
                    id="Model"
                    style={{ hieght: "2.5rem" }}
                    className="p-inputtext-sm w-full "
                    value={state.Model || ""}
                    onChange={(e) =>
                      setState({
                        ...state,
                        Model: e.target.value,
                      })
                    }
                  />
                  {state.submit && !state.Model && (
                    <small className="p-error">require.</small>
                  )}
                </div>
              </Col>
              <Col md={6}>
                Photo
                <div className="flex border-2 align-items-center justify-content-center p-3 ">
                  <Image
                    src={
                      state.base64String
                        ? state.base64String
                        : "/image/blank.jpg"
                    }
                    width={150}
                    height={150}
                    alt="Picture of the author"
                  />
                </div>
                Upload Photo
                <div style={{ display: "flex" }}>
                  <InputText
                    className="p-inputtext-sm w-10 border-noround-right "
                    value={state.nameImg || ""}
                    style={{ height: "2.5rem" }}
                    disabled
                  ></InputText>
                  <input
                    accept="image/*"
                    id="file-upload"
                    onChange={resizeFile}
                    style={{ display: "none" }}
                    type="file"
                  />
                  <label
                    htmlFor="file-upload"
                    style={{ height: "2.5rem" }}
                    className="w-3 pt-2 text-center surface-800  border-round-lg text-white-alpha-90 border-noround-left"
                  >
                    Upload
                  </label>
                </div>
              </Col>
            </Row>
            <Row></Row>
            <Row></Row>
            <Row>
              <Col md={6}>
                <div className="field">
                  <label htmlFor="brand" className="font-bold">
                    Brand
                  </label>
                  <InputText
                    id="brand"
                    style={{ hieght: "2.5rem" }}
                    className="p-inputtext-sm w-full "
                    value={state.brand || ""}
                    onChange={(e) =>
                      setState({
                        ...state,
                        brand: e.target.value,
                      })
                    }
                  />
                  {state.submit && !state.brand && (
                    <small className="p-error">require</small>
                  )}
                </div>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <div className="field">
                  <label htmlFor="size" className="font-bold">
                    Size
                  </label>
                  <InputText
                    id="size"
                    style={{ hieght: "2.5rem" }}
                    className="p-inputtext-sm w-full "
                    value={state.size || ""}
                    onChange={(e) =>
                      setState({
                        ...state,
                        size: e.target.value,
                      })
                    }
                  />
                  {state.submit && !state.size && (
                    <small className="p-error">require</small>
                  )}
                </div>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <div className="field">
                  <label className="font-bold">
                    Sequence
                  </label>
                  <Dropdown
                    style={{ hieght: "2.5rem" }}
                    className="p-inputtext-sm w-full "
                    value={parseInt(state.sequence_id)}
                    onChange={(e) => {
                      setState({ ...state, sequence_id: e.target.value });
                      // onSelectedSubDistrict(e.target.value);
                    }}
                    optionValue="id"
                    options={sequence}
                    optionLabel="name"
                    placeholder="select sequence"
                  />
                  {state.submit && !state.sequence_id && (
                    <small className="p-error">require</small>
                  )}
                </div>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <div className="field">
                  <label  className="font-bold">
                    Branch
                  </label>
                  <Dropdown
                    value={state.branch_id}
                    style={{ hieght: "2.5rem" }}
                    className="p-inputtext-sm w-full "
                    onChange={(e) => {
                      setState({ ...state, branch_id: e.target.value });
                      // onSelectedSubDistrict(e.target.value);
                    }}
                    optionValue="branch_id"
                    options={state.branch}
                    optionLabel="branch_name"
                    placeholder="branch"
                    filter
                  />
                  {state.submit && !state.branch_id && (
                    <small className="p-error">require</small>
                  )}
                </div>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <div className="field">
                  <label className="font-bold">
                    Status
                  </label>
                  <Dropdown
                    style={{ hieght: "2.5rem" }}
                    className="p-inputtext-sm w-full "
                    value={state.device_status}
                    onChange={(e) => {
                      setState({ ...state, device_status: e.target.value });
                      // onSelectedSubDistrict(e.target.value);
                    }}
                    optionValue="id"
                    options={deviceStatus}
                    optionLabel="name"
                    placeholder="status"
                  />
                  {state.submit && !state.branch_id && (
                    <small className="p-error">require</small>
                  )}
                </div>
              </Col>
            </Row>
          </div>
        </Dialog>
      ) : null}
      {/* ) : null} */}
    </>
  );
};

export default DeviceModal;
