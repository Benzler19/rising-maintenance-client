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
    MeasuringPointModel
} from "../../../models";
import Swal from "sweetalert2"; 
const measuring_point_model = new MeasuringPointModel();

const MeasuringPointModal = (props) => {
  const toast = useRef(null);
  const [state, setState] = useState({
    measuring_point_id: "",
    measuring_point_runno: "",
    measuring_point_name: "",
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
    let measuringpoint = await measuring_point_model.getMeasuringPointById({ measuring_point_id: props.id });
    let {
    measuring_point_id,
    measuring_point_runno,
    measuring_point_name,
    update_by,
    update_date,
    create_by,
    create_date,
    } = measuringpoint.data[0] || {};
    setState({
        ...state,
        measuring_point_id,
        measuring_point_runno,
        measuring_point_name,
        update_by,
        update_date,
        create_by,
        create_date,
      isUpdate: measuringpoint.data.length > 0 ? true : false,
      loading: false,
    });
  }
};



  const _onSubmit = () => {
    let {
        measuring_point_id,
        measuring_point_runno,
        measuring_point_name,
        update_by,
        update_date,
        create_by,
        create_date,
      } = state;
    const dataObject = {
        measuring_point_id,
        measuring_point_runno,
        measuring_point_name,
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
      if (value.isConfirmed && measuring_point_runno && measuring_point_name) {
        let res;
        state.isUpdate
          ? (res = await measuring_point_model.updateMeasuringPointById(dataObject))
          : (res = await measuring_point_model.insertMeasuringPoint(dataObject));  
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
        toast.current.show({severity:'error', summary: 'Error', detail:'datarequire', life: 3000});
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
        style={{}}
        visible={props.isShow}
        breakpoints={{ "620px": { width: "10%", } }}
        header={state.isUpdate?"Update Measuring Point":"Add Measuring Point"}
        modal
        className="p-fluid md:w-6 lg:w-5"
        footer={branchDialogFooter}
        onHide={handleClose}
        draggable={false}
      >
        <div className="flex flex-column justify-content-center align-items-center">
            <div>
            <div className="field">
                    <label htmlFor="measuring_point_runno" className="font-bold ">
                      Runno
                    </label>
                    <InputText
                    style={{height:'2.5rem'}}
                      id="measuring_point_runno"
                      className="p-inputtext-sm md:w-full"
                      value={state.measuring_point_runno || ''}
                      onChange={(e) =>
                        setState({...state,measuring_point_runno:e.target.value})
                      }
                    
                    />
                    {state.submit && !state.measuring_point_runno && (
                      <small className="p-error">require</small>
                    )}
            </div>

            <div className="field">
                    <label className="font-bold">
                      Description
                    </label>
                    <InputTextarea
                      value={state.measuring_point_name || ''}
                      className=" md:w-full"
                      onChange={(e) =>
                        setState({
                          ...state,
                          measuring_point_name: e.target.value,
                        })
                      }
                      rows={5}
                      cols={30}
                    />
                    {state.submit && !state.measuring_point_name && (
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

export default MeasuringPointModal;
