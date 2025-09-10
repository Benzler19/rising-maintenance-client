import React, { useEffect, useState, useRef } from "react";
import {
  Dropdown,
  Dialog,
  Toast,
  InputText,
  Button,
  InputTextarea,
  Calendar,
  Divider,
} from "primereact";
import {
  Row,
  Col,
  Enum,
  Loading,
  DateFormat,
} from "../../../components/customComponent";
import {
  PlanModel,
  DeviceModel,
  MaintenanceModel,
  CustomerModel,
} from "../../../models";
import Swal from "sweetalert2";
const device_model = new DeviceModel();
const maintenance_model = new MaintenanceModel();
const customer_model = new CustomerModel();
const plan_model = new PlanModel();

const PlanModal = (props) => {
  const toast = useRef(null);
  const [state, setState] = useState({
    device: [],
    maintenance_id: "",
    device_id: "",
    maintenance_description: "",
    device_name: "",
    date: "",
    status: "",
    update_by: "",
    update_date: "",
    create_by: "",
    create_date: "",
    isUpdate: false,
    loading: true,
    submit: false,
    checklist: [],
    itemToDelete:[]
  });
  useEffect(() => {
    fetchData();
  }, [props.isShow]);

  const fetchData = async () => {
    if (props.isShow) {
      let plan = await plan_model.getPlanById({ plan_id: props.id });
      let device = await device_model.getDeviceBy();
      let customer = await customer_model.getCustomerBy();
      let checklist = await maintenance_model.getMaintenanceByPlanId({
        plan_id: props.id,
      });
      let {
        maintenance_id,
        device_id,
        maintenad,
        customernce_description,
        device_name,
        customer_id,
        date,
        status,
        update_by,
        update_date,
        create_by,
        create_date,
      } = plan.data[0] || {};
      setState({
        ...state,
        device: device.data,
        customer: customer.data,
        checklist: checklist ? checklist.data : [],
        maintenance_id,
        customer_id,
        device_id,
        device_name,
        date: date ? new Date(date) : undefined,
        status,
        update_by,
        update_date,
        create_by,
        create_date,
        isUpdate: plan.data.length > 0 ? true : false,
        loading: false,
      });
    }
  };

  const isCheck = () => {
    const { status, date } = state;
    if (status && date) {
      return true;
    }
    return false;
  };
  const _onSubmit = () => {
    let {
      customer_id,
      maintenance_id,
      device_id,
      date,
      status,
      update_by,
      update_date,
      create_by,
      create_date,
      checklist,
      itemToDelete
    } = state;
    checklist = checklist.filter((obj) => Object.keys(obj).length !== 0);
    const dataObject = {
      customer_id,
      maintenance_id,
      device_id,
      plan_id: props.id ? props.id : null,
      date: DateFormat.toFormat(date, "YYYY-MM-DD"),
      status,
      update_by,
      update_date,
      create_by,
      create_date,
      checklist,
      itemToDelete,
    };
    
    Swal.fire({
      title: "Are you sure ?",
      icon: "warning",
      showCancelButton: true,
    }).then(async (value) => {
      setState({ ...state, submit: true });
      if (value.isConfirmed && isCheck()) {
        let res;
        state.isUpdate
          ? (res = await plan_model.updatePlanById(dataObject))
          : (res = await plan_model.insertPlan(dataObject));
        if (res.require) {
          handleSubmit();
          Swal.fire({
            title: state.isUpdate ? "Updated !" : "Added !",
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then((v) => {
            setState({ ...state, submit: false, checklist: [],itemToDelete:[]  });
          });
        } else {
          setState({ ...state, loading: false, checklist: [],itemToDelete:[] });
          Swal.fire({
            title: "Occured Error !",
            text: "Can't implement !",
            icon: "error",
          });
        }
      } else if (value.isDismissed) {
        setState({ ...state, submit: false, });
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

  const handleAdd = (name, e, idx) => {
    let { checklist } = state;
    checklist.push({});
    setState({ ...state, checklist });
  };

  const handleChecklist = (name, e, idx) => {
    let { checklist } = state;
    checklist[idx][name] = e;
    setState({ ...state, checklist });
  };
  const handleDelete = (idx,maintenance_id) => {
    let { checklist,itemToDelete } = state;
    itemToDelete.push(maintenance_id)
    checklist.splice(idx, 1);
    setState({ ...state, checklist,itemToDelete });
  };

  const handleClose = () => {
    setState({ ...state, submit: false, checklist: [],itemToDelete:[]  });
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

  return (
    <>
      <Toast ref={toast} />
      {!state.loading ? (
        <Dialog
          style={{ width: "80%" }}
          visible={props.isShow}
          breakpoints={{ "620px": { width: "10%" } }}
          header={state.isUpdate ? "Update Plan" : "Add Plan "}
          modal
          className="p-fluid md:w-6 lg:w-5"
          footer={branchDialogFooter}
          onHide={handleClose}
          draggable={false}
        >
          <div>
          <Row>
            <Col md={6} sm={6}>
              <div className="flex flex-column justify-content-center align-items-center">
                <div>
                  <div className="field">
                    <label className="font-bold ">Customer</label>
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
                      filter
                    />
                    {state.submit && !state.customer_id && (
                      <small className="p-error">require</small>
                    )}
                  </div>
                  <div className="field">
                    <label className="font-bold ">Date</label>
                    <Calendar
                      value={state.date}
                      onChange={(e) => {
                        setState({ ...state, date: e.value });
                      }}
                      dateFormat="dd/mm/yy"
                    />
                    {state.submit && !state.date != "" && (
                      <small className="p-error">require</small>
                    )}
                  </div>
                  <div className="field">
                    <label className="font-bold ">Status</label>
                    <Dropdown
                      value={parseInt(state.status)}
                      style={{ hieght: "2.5rem" }}
                      className="p-inputtext-sm w-full "
                      onChange={(e) => {
                        setState({ ...state, status: e.target.value });
                        // onSelectedSubDistrict(e.target.value);
                      }}
                      optionValue="id"
                      options={Enum.planStatus}
                      optionLabel="name"
                      filter
                    />
                    {state.submit && !state.status && (
                      <small className="p-error">require</small>
                    )}
                  </div>
                </div>
              </div>
            </Col>
            <Col  md={1}  >
              <Divider className="hidden lg:block" type="solid" layout="vertical" />
            </Col>
            <Col md={5} >
              <div className='flex flex-column'>
              <label className="font-bold" style={{ marginBottom: "1rem" }}>
                Machine
              </label>
              {state.checklist.map((item, idx) => {
                return (
                  <div className="flex align-items-center" key={idx}>
                    <Dropdown
                      value={state.checklist[idx].device_id}
                      style={{ hieght: "2.5rem" }}
                      className="p-inputtext-sm w-10 mb-3"
                      onChange={(e) =>
                        handleChecklist("device_id", e.target.value, idx)
                      }
                      optionValue="device_id"
                      options={state.device}
                      optionLabel="device_name"
                      filter
                      disabled={state.isUpdate}
                    />
                    <Button
                      className="h-2rem w-2rem text-xs mb-3"
                      icon={
                        <i
                          className="pi pi-times"
                          style={{ fontSize: "0.6rem" }}
                        />
                      }
                      severity="secondary"
                      onClick={() => handleDelete(idx,item.maintenance_id)}
                      text
                    />
                    </div>
          
                );
              })}
              {state.isUpdate? null:
                        <Button
                              onClick={handleAdd}
                              className="h-2rem bg-indigo-900 w-4 "
                              icon={<i className="pi pi-plus" style={{ fontSize: "1rem",color:'white' }} />}
                              text
                            />
              }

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

export default PlanModal;
