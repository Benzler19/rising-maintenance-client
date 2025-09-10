import React, { useEffect, useState } from "react";
import { Dropdown, Dialog, Toast, InputText, Button, InputTextarea, Avatar } from "primereact";
import { Row, Col, Enum } from "../../../components/customComponent";
import { CustomerModel, ProvincesModel, DistrictsModel, SubDistrictsModel, BranchModel } from "../../../models";
import Swal from "sweetalert2";
const customer_model = new CustomerModel();
const province_model = new ProvincesModel();
const district_model = new DistrictsModel();
const sub_district_model = new SubDistrictsModel();
const branch_model = new BranchModel();

const ManageCustomerModal = (props) => {
  const [state, setState] = useState({
    site_name: "",
    loading: true,
    province: [],
    district: [],
    subDistrict: [],
    isActiveOption: [],
    branch: [],
    customer_id: "",
    branch_id: "",
    customer_name: "",
    address_desc: "",
    province_id: "",
    district_id: "",
    sub_district_id: "",
    email: "",
    phone_number: "",
    zip_code: "",
    base64: "",
  });
  useEffect(() => {
    fetchData();
  }, [props.isShow]);
  const fetchData = async () => {
    if(props.isShow){
    let customer = await customer_model.getCustomerById({ customer_id: props.id });
    let province = await province_model.getProvincesBy();
    let branch = await branch_model.getBranchBy();
    let { customer_id, branch_id, customer_name, address_desc, province_id, district_id, sub_district_id, email, phone_number } =
      customer.data[0] || {};

    let newDistrict = []
    if (props.id != "" && props.id != null && customer.data.length > 0 && province_id != "" && province_id != null) {
      newDistrict = await district_model.getDistrictsBy({
        province_id: province_id,
      });
    }
    let newSubDistrict = []
    if (props.id != "" && props.id != null && customer.data.length > 0 && district_id != "" && district_id != null) {
      newSubDistrict = await sub_district_model.getSubDistrictsBy({
        district_id: district_id,
      });
    }
    setState({
      ...state,
      province: province.data,
      branch: branch.data,
      district: newDistrict.data != "" && newDistrict.data != null ? newDistrict.data : [],
      subDistrict: newSubDistrict.data != "" && newSubDistrict.data != null ? newSubDistrict.data : [],
      zip_code: newSubDistrict.data != "" && newSubDistrict.data != null ? newSubDistrict.data[0].zip_code : "",
      customer_id,
      branch_id,
      customer_name,
      address_desc,
      province_id: province_id ? parseInt(province_id) : "",
      district_id: district_id ? parseInt(district_id) : "",
      sub_district_id: sub_district_id ? parseInt(sub_district_id) : "",
      email,
      phone_number,
      isActiveOption: Enum.isactive,
      check_ins: customer.data.length > 0 ? 1 : 0,
      loading: false,
    });
  }
};
  const _onSubmit = () => {
    const dataObject = {
      customer_id: state.customer_id,
      branch_id: state.branch_id,
      customer_name: state.customer_name,
      address_desc: state.address_desc,
      province_id: state.province_id,
      district_id: state.district_id,
      sub_district_id: state.sub_district_id,
      email: state.email,
      phone_number: state.phone_number,
    };
    Swal.fire({
      title: "Are you sure ?",
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value) {
        let res;
        state.check_ins == 0 ? (res = await customer_model.insertCustomer(dataObject)) : (res = await customer_model.updateCustomerById(dataObject));
        if (res.require) {
          Swal.fire({
            title: state.check_ins === 0 ? "Added !" : "Updated !",
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then((v) => {
            // props.fetchData();
            handleSubmit();
          });
        } else {
          setState({ ...state, loading: false });
          Swal.fire({
            title: "Occured Error !",
            text: "Can't implement !",
            icon: "error",
          });
        }
      }
    });
  };
  const handleClose = () => props.onClose();
  const handleSubmit = () => {
    props.onSave();
  };
  const ftDistrict = async (item) => {
    let district = await district_model.getDistrictsBy({
      province_id: item,
    });
    setState({
      ...state,
      province_id: item,
      district_id: "",
      sub_district_id: "",
      zip_code: "",
      subDistrict: [],
      district: district.data,
    });
  };

  const ftSubDistrict = async (item) => {
    let subDistrict = await sub_district_model.getSubDistrictsBy({
      district_id: item,
    });
    setState({
      ...state,
      district_id: item,
      sub_district_id: "",
      zip_code: subDistrict.data ? subDistrict.data[0].zip_code : "",
      subDistrict: subDistrict.data,
    });
  };

  return (
    <>
      <Dialog
        header={`${state.check_ins == 1 ? "Update Customer" : "Add Customer"}`}
        visible={props.isShow}
        style={{ width: "100vh", height: "auto" }}
        onHide={() => handleClose()}
        draggable={false}
        footer={() => (
          <>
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
          </>
        )}
      >
        <Row>
          <Col md={12}>
            <div style={{ textAlign: "center" }}>
              <Avatar icon="pi pi-user" className="mr-2" size="xlarge" shape="circle" />
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <label>Company/Agency name</label>
            <br />
            <InputText
              id="customer_name"
              className="p-inputtext-sm w-full"
              value={state.customer_name || ""}
              onChange={(e) => setState({ ...state, customer_name: e.target.value })}
              placeholder="company/agency name"
            />
          </Col>
        </Row>
        <hr className="opacity-50" />
        <Row>
          <Col md={6}>
            <label>Address</label>
            <br />
            <InputTextarea
              id="address_desc"
              rows={6}
              cols={30}
              className="p-inputtext-sm w-full"
              value={state.address_desc || ""}
              onChange={(e) => setState({ ...state, address_desc: e.target.value })}
              placeholder="address"
            />
          </Col>
          <Col md={6}>
            <Row>
              <Col md={6}>
                <label>Province</label>
                <br />
                <Dropdown
                  style={{ height: "2.5rem" }}
                  className={"p-inputtext-sm col-12 p-0"}
                  value={state.province_id}
                  options={state.province}
                  onChange={(e) => {
                    setState({ ...state, province_id: e.target.value });
                    ftDistrict(e.target.value);
                  }}
                  optionLabel="name_th"
                  optionValue="id"
                  placeholder="provice"
                  filter
                />
              </Col>
              <Col md={6}>
                <label>District</label>
                <br />
                <Dropdown
                  style={{ height: "2.5rem" }}
                  className={"p-inputtext-sm col-12 p-0"}
                  value={state.district_id}
                  options={state.district}
                  onChange={(e) => {
                    setState({ ...state, district_id: e.target.value });
                    ftSubDistrict(e.target.value);
                  }}
                  optionLabel="name_th"
                  optionValue="id"
                  placeholder="district"
                  filter
                  disabled={state.district == ""}
                />
              </Col>
              <Col md={6}>
                <label>Subdistrict</label>
                <br />
                <Dropdown
                  style={{ height: "2.5rem" }}
                  className={"p-inputtext-sm col-12 p-0"}
                  value={state.sub_district_id}
                  options={state.subDistrict}
                  onChange={(e) => {
                    setState({ ...state, sub_district_id: e.target.value });
                  }}
                  optionLabel="name_th"
                  optionValue="id"
                  placeholder="subdistirct"
                  filter
                  disabled={state.subDistrict == ""}
                />
              </Col>
              <Col md={6}>
                <label>Zipcode</label>
                <br />
                <InputText
                  id="username"
                  className="p-inputtext-sm w-full"
                  value={state.zip_code || ""}
                  placeholder="zipcode"
                  disabled
                />
              </Col>
            </Row>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <label>Branch</label>
            <br />
            <Dropdown
              style={{ height: "2.5rem" }}
              className={"p-inputtext-sm col-12 p-0"}
              value={state.branch_id}
              options={state.branch}
              onChange={(e) => {
                setState({ ...state, branch_id: e.target.value });
              }}
              optionLabel="branch_name"
              optionValue="branch_id"
              placeholder="branch"
              filter
            />
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <label>Email</label>
            <br />
            <InputText
              id="email"
              type="email"
              className="p-inputtext-sm w-full"
              value={state.email || ""}
              onChange={(e) => setState({ ...state, email: e.target.value })}
              placeholder="email"
            />
          </Col>
          <Col md={6}>
            <label>Tel. </label>
            <br />
            <InputText
              id="phone_number"
              keyfilter="int"
              className="p-inputtext-sm w-full"
              value={state.phone_number || ""}
              onChange={(e) => setState({ ...state, phone_number: e.target.value })}
              placeholder="phone number"
            />
          </Col>
        </Row>
      </Dialog>
    </>
  );
};

export default ManageCustomerModal;
