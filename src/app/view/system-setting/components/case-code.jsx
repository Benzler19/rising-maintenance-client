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
    CasesCodeModel
} from "../../../models";
import Swal from "sweetalert2"; 
const casescode_model = new CasesCodeModel();

const CasesCodeModal = (props) => {
  const toast = useRef(null);
  const [state, setState] = useState({
    case_id: "",
    case_runno: "",
    case_desc: "",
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
    let casescode = await casescode_model.getCasesCodeById({ case_id: props.id });
    let {
      case_id,
      case_runno,
      case_desc,
      update_by,
      update_date,
      create_by,
      create_date,
    } = casescode.data[0] || {};

    setState({
        ...state,
        case_id,
        case_runno,
        case_desc,
        update_by,
        update_date,
        create_by,
        create_date,
      isUpdate: casescode.data.length > 0 ? true : false,
      loading: false,
    });
  }};



  const _onSubmit = () => {
    let {
        case_id,
        case_runno,
        case_desc,
        update_by,
        update_date,
        create_by,
        create_date,
      } = state;
    const dataObject = {
        case_id,
        case_runno,
        case_desc,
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
      if (value.isConfirmed && case_runno && case_desc) {
        let res;
        state.isUpdate
          ? (res = await casescode_model.updateCasesCodeById(dataObject))
          : (res = await casescode_model.insertCasesCode(dataObject));  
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
        header={state.isUpdate?"Update Case Code":"Add Case Code "}
        modal
        className="p-fluid md:w-6 lg:w-5"
        footer={branchDialogFooter}
        onHide={handleClose}
        draggable={false}
      >
        <div className="flex flex-column justify-content-center align-items-center">
          <div>
            <div className="field">
                    <label htmlFor="case_runno" className="font-bold ">
                      Cases Code 
                    </label>
                    <InputText
                    style={{height:'2.5rem'}}
                      id="case_runno"
                      className=" md:w-full"
                      value={state.case_runno || ''}
                      onChange={(e) =>
                        setState({...state,case_runno:e.target.value})
                      }
                    
                    />
                    {state.submit && !state.case_runno && (
                      <small className="p-error">require</small>
                    )}
            </div>

            <div className="field">
                    <label  className="font-bold">
                      Description
                    </label>
                    <InputTextarea
                      value={state.case_desc || ''}
                      className=" md:w-full"
                      onChange={(e) =>
                        setState({
                          ...state,
                          case_desc: e.target.value,
                        })
                      }
                      rows={5}
                      cols={30}
                    />
                    {state.submit && !state.case_desc && (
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

export default CasesCodeModal;
