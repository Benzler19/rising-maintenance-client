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
    BomModel,
    DeviceTypeModel,
    BranchModel,
} from "../../../models";
import Swal from "sweetalert2"; 
const bom_model = new BomModel();
const device_type_model = new DeviceTypeModel()
const branch_model = new BranchModel()
const BomModal = (props) => {
  const toast = useRef(null);
  const [state, setState] = useState({
    branch:[],
    deviceType:[],
    bom_id: "",
    bom_code: "",
    bom_no: "",
    device_type_id:"",
    device_type_name:"",
    branch_name:"",
    bom_part_name:"",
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
    let bom = await bom_model.getBomById({ bom_id: props.id });
    const deviceType = await device_type_model.getDeviceTypeBy();
    const branch = await branch_model.getBranchBy();
    let {
        bom_id,
        bom_code,
        bom_no,
        device_type_id,
        device_type_name,
        bom_part_name,
        branch_id,
        branch_name,
        update_by,
        update_date,
        create_by,
        create_date,
    } = bom.data[0] || {};
    setState({
        ...state,
        deviceType:deviceType.data,
        branch:branch.data,
        bom_id,
        bom_code,
        bom_no,
        device_type_id,
        device_type_name,
        bom_part_name,
        branch_id,
        branch_name,
        update_by,
        update_date,
        create_by,
        create_date,
      isUpdate: bom.data.length > 0 ? true : false,
      loading: false,
    });
  }};



  const _onSubmit = () => {
    let {
        bom_id,
        bom_code,
        bom_no,
        device_type_id,
        bom_part_name,
        branch_id,
        update_by,
        update_date,
        create_by,
        create_date,
      } = state;
    const dataObject = {
        bom_id,
        bom_code,
        bom_no,
        device_type_id,
        bom_part_name,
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
      if (value.isConfirmed && bom_code && bom_no && device_type_id && bom_part_name && branch_id) {
        let res;
        state.isUpdate
          ? (res = await bom_model.updateBomById(dataObject))
          : (res = await bom_model.insertBom(dataObject));  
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
        header={state.isUpdate?"Update Bom":"Add Bom "}
        modal
        className="p-fluid md:w-6 lg:w-5"
        footer={branchDialogFooter}
        onHide={handleClose}
        draggable={false}
      >
        <div className="flex flex-column justify-content-center align-items-center">
          <div>
            <div className="field">
                    <label htmlFor="bom_code" className="font-bold ">
                      Bom Code 
                    </label>
                    <InputText
                    style={{height:'2.5rem'}}
                      id="bom_code"
                      className=" md:w-full"
                      value={state.bom_code || ''}
                      onChange={(e) =>
                        setState({...state,bom_code:e.target.value})
                      }
                    
                    />
                    {state.submit && !state.bom_code && (
                      <small className="p-error">require</small>
                    )}
            </div>
            <div className="field">
                    <label htmlFor="bom_no" className="font-bold ">
                      Bom No 
                    </label>
                    <InputText
                    style={{height:'2.5rem'}}
                      id="bom_no"
                      className=" md:w-full"
                      value={state.bom_no || ''}
                      onChange={(e) =>
                        setState({...state,bom_no:e.target.value})
                      }
                    
                    />
                    {state.submit && !state.bom_no && (
                      <small className="p-error">require</small>
                    )}
            </div>
            <div className="field">
                    <label  className="font-bold ">
                      Device Type 
                    </label>
                    <Dropdown
                    value={state.device_type_id}
                    style={{ hieght: "2.5rem" }}
                    className="p-inputtext-sm w-full "
                    onChange={(e) => {
                      setState({ ...state, device_type_id: e.target.value });
                      // onSelectedSubDistrict(e.target.value);
                    }}
                    optionValue="device_type_id"
                    options={state.deviceType}
                    optionLabel="device_type_name"
                    filter
                  />
                    {state.submit && !state.device_type_id && (
                      <small className="p-error">require</small>
                    )}
            </div>
            <div className="field">
                    <label htmlFor="bom_part_name" className="font-bold ">
                      Bom Part Name 
                    </label>
                    <InputText
                    style={{height:'2.5rem'}}
                      id="bom_part_name"
                      className=" md:w-full"
                      value={state.bom_part_name || ''}
                      onChange={(e) =>
                        setState({...state,bom_part_name:e.target.value})
                      }
                    
                    />
                    {state.submit && !state.bom_part_name && (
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

export default BomModal;
