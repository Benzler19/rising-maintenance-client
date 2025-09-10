import React, { useEffect, useState, useRef } from "react";
import {
  Dropdown,
  Dialog,
  Toast,
  InputText,
  Button,
  InputTextarea,
} from "primereact";
import { Row, Col, Enum, Loading } from "../../../components/customComponent";
import {
    DeviceTypeModel,
    BranchModel
} from "../../../models";
import Swal from "sweetalert2"; 
const device_type_model = new DeviceTypeModel();
const branch_model = new BranchModel();
const DeviceTypeModal = (props) => {
  const toast = useRef(null);
  const [state, setState] = useState({
    branch:[],
    device_type_id: "",
    device_type_name: "",
    device_type_desc: "",
    branch_id:"",
    update_by: "",
    update_date: "",
    create_by: "",
    create_date: "",
    isUpdate: false,
    loading: true,
    submit: false,
  });

  useEffect(() => {
    fetchData();
  }, [props.isShow])

  const fetchData = async () => {
    if(props.isShow){
    let deviceType = await device_type_model.getDeviceTypeById({ device_type_id: props.id });
    let branch = await branch_model.getBranchBy();
    let {
        device_type_id,
        device_type_name,
        device_type_desc,
        branch_id,
        update_by,
        update_date,
        create_by,
        create_date,
    } = deviceType.data[0] || {};

    setState({
        ...state,
        branch:branch.data,
        device_type_id,
        device_type_name,
        device_type_desc,
        branch_id,
        update_by,
        update_date,
        create_by,
        create_date,
      isUpdate: deviceType.data.length > 0 ? true : false,
      loading: false,
    });
  }};



  const _onSubmit = () => {
    let {
        device_type_id,
        device_type_name,
        device_type_desc,
        branch_id,
        update_by,
        update_date,
        create_by,
        create_date,
      } = state;
    const dataObject = {
        device_type_id,
        device_type_name,
        device_type_desc,
        branch_id,
        update_by,
        update_date,
        create_by,
        create_date,
    };
    
    Swal.fire({
      title: "Are you sure ?",
      icon: "warning",
      showCancelButton: true,
    }).then(async (value) => {
      setState({...state,submit:true})
      if (value.isConfirmed && device_type_name && branch_id) {
        let res;
        state.isUpdate
          ? (res = await device_type_model.updateDeviceTypeById(dataObject))
          : (res = await device_type_model.insertDeviceType(dataObject));  
        if (res.require) {
          handleSubmit();
          Swal.fire({ 
            title: state.isUpdate ?  "Updated !": "Added !" ,
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then((v) => {
            setState({...state,submit:false})
          });
        }
         else {
          setState({ ...state, loading: false });
          Swal.fire({
            title: "Occured Error !",
            text: "Can't implement !",
            icon: "error",
          });
        }
      }
      else if (value.isDismissed){
        setState({...state,submit:false})
      }
      else{
        toast.current.show({severity:'error', summary: 'Error', detail:'requiredata', life: 3000});
      }
    });
  };


  const handleClose = () => {
    setState({...state,submit:false})
    props.onClose();
  };
  const handleSubmit = () => {
    props.onSave();
  };
  const branchDialogFooter = (
    <React.Fragment>
        <Button
        className='h-2rem bg-indigo-900'
        label="Submit"
        icon="pi pi-check"
        onClick={() => {
          _onSubmit();
        }}
      />
      <Button
      className='border-black-alpha-70 text-900 h-2rem'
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
      {!state.loading? 
      <Dialog
        style={{ width: "80%" }}
        visible={props.isShow}
        breakpoints={{ "620px": { width: "10%",  } }}
        header={state.isUpdate?"Update Machine Type":"Add Machine Type"}
        modal
        className="p-fluid md:w-6 lg:w-5"
        footer={branchDialogFooter}
        onHide={handleClose}
        draggable={false}
      >
        <div className="flex flex-column justify-content-center align-items-center">
          <div>
            <div className="field">
                    <label htmlFor="device_type_name" className="font-bold ">
                      Device Type Name 
                    </label>
                    <InputText
                    style={{height:'2.5rem'}}
                      id="device_type_name"
                      className=" md:w-full"
                      value={state.device_type_name || ''}
                      onChange={(e) =>
                        setState({...state,device_type_name:e.target.value})
                      }
                    
                    />
                    {state.submit && !state.device_type_name && (
                      <small className="p-error">require</small>
                    )}
            </div>

            <div className="field">
                    <label  className="font-bold">
                      Description
                    </label>
                    <InputTextarea
                      value={state.device_type_desc || ''}
                      className=" md:w-full"
                      onChange={(e) =>
                        setState({
                          ...state,
                          device_type_desc: e.target.value,
                        })
                      }
                      rows={5}
                      cols={30}
                    />
                    {state.submit && !state.device_type_desc && (
                      <small className="p-error">require</small>
                    )}
                  </div>
                  <div className="field">
                    <label  className="font-bold ">
                      Branch Name 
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
                    filter
                  />
                    {state.submit && !state.branch_id && (
                      <small className="p-error">require</small>
                    )}
            </div>       
            </div>
        </div>
      </Dialog>:null}
      {/* ) : null} */}
    </>
  );
};

export default DeviceTypeModal;
