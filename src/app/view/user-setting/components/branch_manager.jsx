import React, { useEffect, useState, useRef } from "react";
import {
  Dropdown,
  Dialog,
  Toast,
  InputText,
  Button,
  InputTextarea,
  Card,
} from "primereact";
import GROBAL from "@/app/GLOBAL";
import { Row, Col, Enum } from "../../../components/customComponent";
import {
  DeviceModel,
  ProvincesModel,
  DistrictsModel,
  SubDistrictsModel,
  BranchModel,
} from "../../../models";
import Swal from "sweetalert2";
import GoogleMapReact from "google-map-react";
import { Map, GoogleApiWrapper, Marker } from "google-maps-react";
import { StyledMap } from "../../../components/customComponent/styled.component";
const provinces_model = new ProvincesModel();
const districts_model = new DistrictsModel();
const sub_districts_model = new SubDistrictsModel();
const branch_model = new BranchModel();

const BranchModal = (props) => {
  const toast = useRef(null);
  const [state, setState] = useState({
    branch_name: "",
    address_desc: "",
    province_id: "",
    branch_id: "",
    sub_district_id: "",
    district_id: "",
    subDistirct: "",
    email: "",
    latitude: "",
    phone_number: "",
    longtitude: "",
    zip_code: "",
    isUpdate: false,
    province_option: [],
    district_option: [],
    sub_district_option: [],
    province: [],
    district: [],
    subDistrict: [],
    selectedProvince: [],
    selectedDistrict: [],
    selectedSubDistrict: [],
    loading: true,
    submit: false,
    defaultCenter: { lat: 10.99835602, lng: 10.99835602 },
  });

  useEffect(() => {
    fetchData();
  }, [props.isShow]);

  const fetchData = async () => {  
    if (props.isShow) {
      let branch = await branch_model.getBranchById({ branch_id: props.id });
      let {
        branch_id,
        branch_name,
        address_desc,
        province_id,
        district_id,
        sub_district_id,
        email,
        phone_number,
        latitude,
        longtitude,
      } = branch.data[0] || {};

      const provinces = await provinces_model.getProvincesBy();
      const districts = await districts_model.getDistrictsByProvinceId({
        province_id: province_id,
      });
      const subdistrict = await sub_districts_model.getSubDistrictsByDistrictId(
        {
          district_id: district_id,
        }
      );
      setState({
        branch_id,
        branch_name,
        address_desc,
        province_id,
        sub_district_id,
        district_id,
        email,
        phone_number,
        latitude,
        longtitude,
        province_option: provinces.data,
        district_option: districts.data,
        sub_district_option: subdistrict.data,
        isUpdate: branch.data.length > 0 ? true : false,
        loading: false,
      });
    }
  };
  const AnyReactComponent = () => (
    <i
      className="pi pi-map-marker"
      style={{ fontSize: "2rem", color: "red" }}
    ></i>
  );


  const _onSubmit = () => {
    let {
      branch_id,
      branch_name,
      address_desc,
      province_id,
      sub_district_id,
      district_id,
      email,
      phone_number,
      latitude,
      longtitude,
    } = state;
    const dataObject = {
      branch_id,
      branch_name,
      address_desc,
      province_id,
      sub_district_id,
      district_id,
      email,
      phone_number,
      latitude,
      longtitude,
    };
    Swal.fire({
      title: "Are you sure ?",
      icon: "warning",
      showCancelButton: true,
    }).then(async (value) => {
      setState({ ...state, submit: true });
      if (
        value.isConfirmed &&
        branch_name &&
        address_desc &&
        province_id &&
        sub_district_id &&
        district_id &&
        phone_number
      ) {
        let res;
        state.isUpdate
          ? (res = await branch_model.updateBranchById(dataObject))
          : (res = await branch_model.insertBranch(dataObject));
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
            title: "Occured Error !",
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
  const onSelectedProvince = async (e) => {
    const selectProvinceId = e;
    let district_option = await districts_model.getDistrictsByProvinceId({
      province_id: selectProvinceId,
    });
    let province_option = await provinces_model.getProvincesBy();

    setState({
      ...state,
      province_id: selectProvinceId,
      province_option: province_option.data,
      district_option: district_option.data,
      sub_district_option: null,
    });
  };

  const onSelectedDistrict = async (e) => {
    const selectDistrictId = e;

    const subdistrict_option =
      await sub_districts_model.getSubDistrictsByDistrictId({
        district_id: selectDistrictId,
      });

    setState({
      ...state,
      district_id: selectDistrictId,
      sub_district_option: subdistrict_option.data,
    });
  };
  const onCilckCard = () => {};
  const onSelectedSubDistrict = async (e) => {
    let _zip_code = state.zip_code;
    state.sub_district_option.filter((i) => {
      if (i.id == e) {
        _zip_code = i.zip_code;
      }
    });
    const selectsSubDistirctId = e;
    setState({
      ...state,
      sub_district_id: selectsSubDistirctId,
      zip_code: _zip_code,
    });
  };

  const handleClose = () => {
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
      {!state.loading  ? (
    
        <Dialog
          style={{ width: "60%" }}
          visible={props.isShow}
          breakpoints={{ "620px": { width: "10%" } }}
          header={state.isUpdate ? "Update Branch" : "Add Branch"}
          modal
          className="p-fluid"
          footer={branchDialogFooter}
          onHide={handleClose}
          draggable={false}
        >
          <div>
            <Row>
              <Col md={12}>
                <Row>
                  <Col md={6} sm={12}>
                    <div className="field">
                      <label htmlFor="branch_name" className="font-bold">
                        Branch Name
                      </label>
                      <InputText
                        style={{ hieght: "2.5rem" }}
                        id="branch_name"
                        className="p-inputtext-sm w-full block"
                        value={state.branch_name || ""}
                        onChange={(e) =>
                          setState({ ...state, branch_name: e.target.value })
                        }
                      />
                      {state.submit && !state.branch_name && (
                        <small className="p-error">
                          require
                        </small>
                      )}
                    </div>
                    <div className="field">
                      <label  className="font-bold">
                        Address
                      </label>
                      <InputTextarea
                        className=""
                        value={state.address_desc || ""}
                        onChange={(e) =>
                          setState({
                            ...state,
                            address_desc: e.target.value,
                          })
                        }
                        rows={5}
                        cols={30}
                      />
                      {state.submit && !state.address_desc && (
                        <small className="p-error">
                          require
                        </small>
                      )}
                    </div>
                    <div className="field">
                      <label  className="font-bold">
                        Province
                      </label>
                      <Dropdown
                        style={{ hieght: "2.5rem" }}
                        className="p-inputtext-sm w-full "
                        value={parseInt(state.province_id)}
                        onChange={(e) => {
                          onSelectedProvince(e.target.value);
                        }}
                        options={state.province_option}
                        optionLabel="name_th"
                        optionValue="id"
                        placeholder="Select a provice"
                        filter
                      />
                      {state.submit && !state.province_id && (
                        <small className="p-error">
                          require
                        </small>
                      )}
                    </div>
                    <div className="field">
                      <label  className="font-bold">
                        District
                      </label>
                      <Dropdown
                        style={{ hieght: "2.5rem" }}
                        className="p-inputtext-sm w-full "
                        value={parseInt(state.district_id)}
                        onChange={(e) => {
                          onSelectedDistrict(e.target.value);
                        }}
                        disabled={!state.province_id}
                        options={state.district_option}
                        optionLabel="name_th"
                        optionValue="id"
                        placeholder="Select a district"
                        filter
                      />
                      {state.submit && !state.district_id && (
                        <small className="p-error">
                          require
                        </small>
                      )}
                    </div>
                    <div className="field">
                      <label  className="font-bold">
                        Subdistrict
                      </label>
                      <Dropdown
                        style={{ hieght: "2.5rem" }}
                        className="p-inputtext-sm w-full "
                        value={parseInt(state.sub_district_id)}
                        onChange={(e) => {
                          onSelectedSubDistrict(e.target.value);
                        }}
                        optionValue="id"
                        disabled={!state.district_id}
                        options={state.sub_district_option}
                        optionLabel="name_th"
                        placeholder="Select a subdistrict"
                        filter
                      />
                      {state.submit && !state.sub_district_id && (
                        <small className="p-error">
                          require
                        </small>
                      )}
                    </div>
                  </Col>
                  <Col md={6} sm={12}>
                  <div className="field">
                      <label htmlFor="latitude" className="font-bold">
                        latitude
                      </label>
                      <InputText
                        type="email"
                        style={{ hieght: "2.5rem" }}
                        className="p-inputtext-sm w-full "
                        id="latitude"
                        value={state.latitude || ""}
                        onChange={(e) =>
                          setState({
                            ...state,
                            latitude: e.target.value,
                          })
                        }
                      />
                      {/* {state.submit && !state.email && (
                      <small className="p-error">Name is required.</small>
                    )} */}
                    </div>
                    <div className="field">
                      <label htmlFor="longtitude" className="font-bold">
                        longtitude
                      </label>
                      <InputText
                        type="number"
                        style={{ hieght: "2.5rem" }}
                        className="p-inputtext-sm w-full "
                        id="longtitude"
                        value={state.longtitude || ""}
                        onChange={(e) =>
                          setState({
                            ...state,
                            longtitude: e.target.value,
                          })
                        }
                      />
                      {/* {state.submit && !state.email && (
                      <small className="p-error">Name is required.</small>
                    )} */}
                    </div>
                    <div className="field">
                      <label htmlFor="zip_code" className="font-bold">
                        Zipcode
                      </label>
                      <InputText
                        style={{ hieght: "2.5rem" }}
                        className="p-inputtext-sm w-full "
                        id="zip_code"
                        value={state.sub_district_id || ""}
                        optionlabel="zip_code"
                        // onChange={(e) =>{
                        //   setState({...state,zip_code:e.target.value})
                        // }}
                      />
                      {state.submit && !state.sub_district_id && (
                        <small className="p-error">
                          require
                        </small>
                      )}
                    </div>
                    <div className="field">
                      <label htmlFor="email" className="font-bold">
                        Email
                      </label>
                      <InputText
                        type="email"
                        style={{ hieght: "2.5rem" }}
                        className="p-inputtext-sm w-full "
                        id="email"
                        value={state.email || ""}
                        onChange={(e) =>
                          setState({
                            ...state,
                            email: e.target.value,
                          })
                        }
                      />
                      {/* {state.submit && !state.email && (
                      <small className="p-error">Name is required.</small>
                    )} */}
                    </div>
                    <div className="field">
                      <label htmlFor="phone_number" className="font-bold">
                        Tel.
                      </label>
                      <InputText
                        type="number"
                        style={{ hieght: "2.5rem", maxLength: "5" }}
                        className="p-inputtext-sm w-full "
                        id="phone_number"
                        value={state.phone_number || ""}
                        onChange={(e) =>
                          setState({
                            ...state,
                            phone_number: e.target.value,
                          })
                        }
                      />
                      {state.submit && !state.phone_number && (
                        <small className="p-error">
                          require
                        </small>
                      )}
                    </div>
                    {/* {state.loading ? null : (
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "20rem",
                        }}
                      >
                        <StyledMap>
                          <Map
                            google={props.google}
                            zoom={14}
                            initialCenter={{
                              lat: 814.978739,
                              lng: 102.0846441,
                            }}
                            center={{ lat: 14.9788739, lng: 102.0846441 }}
                          >
                            <Marker
                              position={{ lat: state.latitude?state.latitude:0, lng: state.longtitude?state.longtitude:0 }}
                            />
                          </Map>
                        </StyledMap>
                      </div>
                    )} */}
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
        </Dialog>
      ) : null}
      {/* ) : null} */}
    </>
  );
};

export default BranchModal;
