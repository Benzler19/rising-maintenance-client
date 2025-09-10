import React, { useEffect, useState } from "react";
import { Dropdown, Dialog, InputText, Button, Divider, Image } from "primereact";
import { Row, Col, Enum } from "../../../components/customComponent";
import { UserModel, ProvincesModel, DistrictsModel, SubDistrictsModel, BranchModel, RoleModel } from "../../../models";
import Swal from "sweetalert2";
import Resizer from "react-image-file-resizer";
const user_model = new UserModel();
const province_model = new ProvincesModel();
const district_model = new DistrictsModel();
const sub_district_model = new SubDistrictsModel();
const branch_model = new BranchModel();
const role_model = new RoleModel();

const ManageUserModal = (props) => {
  const [state, setState] = useState({
    site_name: "",
    loading: true,
    user_id: "",
    username: "",
    password: "",
    rePassword: "",
    role_id: "",
    base64String: "",
    nameImg: "",
    first_name: "",
    last_name: "",
    tel: "",
    email: "",
    position: "",
    showResetPass: false,
  });
  useEffect(() => {
    fetchData();
  }, [props.isShow]);
  const fetchData = async () => {
    if (props.isShow) {
      let user = await user_model.getUserById({ user_id: props.id });
      let role = await role_model.getRoleBy();
      let { user_id, username, password, role_id, base64String, nameImg, first_name, last_name, tel, email, position,role_name } = user.data[0] || {};
      setState({
        ...state,
        role: role.data,
        user_id,
        username,
        password,
        role_id: parseInt(role_id),
        base64String,
        nameImg,
        first_name,
        last_name,
        tel,
        email,
        position,
        role_name,
        check_ins: user.data.length > 0 ? 1 : 0,
        loading: false,
      });
    }
  };
  const _onSubmit = () => {
    const dataObject = {
      user_id: state.user_id,
      username: state.username,
      password: state.check_ins === 0 ? state.password : state.rePassword,
      role_id: state.role_id,
      base64String: state.base64String,
      nameImg: state.nameImg,
      first_name: state.first_name,
      last_name: state.last_name,
      tel: state.tel,
      email: state.email,
      position: state.position,
    };
    Swal.fire({
      title: "Are you sure ?",
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value) {
        let res;
        state.check_ins == 0 ? (res = await user_model.insertUser(dataObject)) : (res = await user_model.updateUserById(dataObject));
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
  const handleClose = () => {
    setState({
      site_name: "",
      loading: true,
      user_id: "",
      username: "",
      rePassword: "",
      role_id: "",
      base64String: "",
      nameImg: "",
      first_name: "",
      last_name: "",
      tel: "",
      email: "",
      position: "",
      showResetPass: false,
    });
    props.onClose();
  };
  const handleSubmit = () => {
    props.onSave();
  };

  const resizeFile = (event) =>
    new Promise((resolve) => {
      if (event.target != "" && event.target != null && event.target.files[0] != "" && event.target.files[0] != null) {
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
      <Dialog
        header={`${state.check_ins == 1 ? "Update User" : "Add User"}`}
        visible={props.isShow}
        style={{ width: "100vh", height: "auto" }}
        onHide={() => handleClose()}
        draggable={false}
        maximizable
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
            <Row>
              <Col md={5}>
                <Row>
                  <Col md={12}>
                    <label>User</label>
                    <br />
                    <InputText
                      id="username"
                      className="p-inputtext-sm w-full mb-2"
                      value={state.username || ""}
                      onChange={(e) => setState({ ...state, username: e.target.value })}
                      placeholder="user"
                    />
                    <br />
                    {state.check_ins == 0 ? (
                      <div>
                        <label>Password</label>
                        <br />
                        <InputText
                          id="password"
                          className="p-inputtext-sm w-full mb-2"
                          value={state.password || ""}
                          onChange={(e) => setState({ ...state, password: e.target.value })}
                          placeholder="password"
                        />
                        <br />{" "}
                      </div>
                    ) : (
                      <div>
                        {state.showResetPass == true ? (
                          <Row>
                            <Col md={10}>
                              <label>Changepassword</label>
                              <br />
                              <InputText
                                id="rePassword"
                                className="p-inputtext-sm w-full mb-2"
                                value={state.rePassword || ""}
                                onChange={(e) => setState({ ...state, rePassword: e.target.value })}
                                placeholder="password"
                              />
                            </Col>
                            <Col md={2}>
                              <Button
                                label="X"
                                severity="danger"
                                style={{ height: "2.5rem", marginTop: "1.5rem" }}
                                onClick={() => {
                                  setState({ ...state, rePassword: "", showResetPass: false });
                                }}
                              />
                            </Col>
                          </Row>
                        ) : null}
                        {state.showResetPass == false ? (
                          <Button
                            style={{ height: "2.5rem", marginTop: "1rem", marginBottom: "1rem" }}
                            label="Change Password"
                            severity="warning"
                            onClick={() => {
                              setState({ ...state, showResetPass: true });
                            }}
                          />
                        ) : null}
                      </div>
                    )}
                    <label>Grant</label>
                    <Dropdown
                      style={{ height: "2.5rem" }}
                      className={"p-inputtext-sm col-12 p-0 mb-2"}
                      value={state.role_id}
                      options={state.role}
                      onChange={(e) => {
                        setState({ ...state, role_id: e.target.value });
                      }}
                      optionLabel="role_name"
                      optionValue="role_id"
                      placeholder="grant"
                      filter
                    />
                    <br />
                    Photo
                    <div className="flex align-items-center justify-content-center p-0">
                      <Image src={state.base64String ? state.base64String : "/image/prof.jpg"} width={100} height={100} alt="Picture of the author" />
                    </div>
                    <br />
                    <div style={{ display: "flex", padding: 0 }}>
                      <InputText className="w-full border-noround-right" value={state.nameImg || ""} style={{ width: "", height: "1rem" }} disabled></InputText>
                      <input accept="image/*" id="file-upload" onChange={resizeFile} style={{ display: "none" }} type="file" />
                      <label htmlFor="file-upload" className="surface-800 border-round-lg text-white-alpha-90 border-noround-left">
                        Upload
                      </label>
                    </div>
                  </Col>
                </Row>
              </Col>
              {/* <Col md={2}> */}
              <div className="w-full md:w-2">
                <Divider layout="vertical" className="hidden md:flex">
                  <b>OR</b>
                </Divider>
                <Divider layout="horizontal" className="flex md:hidden" align="center">
                  <b>OR</b>
                </Divider>
                </div>
              {/* </Col> */}
              <Col md={5}>
              {/* <div className="w-full md:w-5 flex align-items-center justify-content-center py-5"> */}
                <Row>
                  <Col md={12}>
                    <label>Firstname</label>
                    <InputText
                      id="first_name"
                      className="p-inputtext-sm w-full mb-2"
                      value={state.first_name || ""}
                      onChange={(e) => setState({ ...state, first_name: e.target.value })}
                      placeholder="firstname"
                    />
                    <br />
                    <label>Lastname</label>
                    <InputText
                      id="last_name"
                      className="p-inputtext-sm w-full mb-2"
                      value={state.last_name || ""}
                      onChange={(e) => setState({ ...state, last_name: e.target.value })}
                      placeholder="lastname"
                    />
                    <br />
                    <label>Tel</label>
                    <InputText
                      id="tel"
                      className="p-inputtext-sm w-full mb-2"
                      value={state.tel || ""}
                      onChange={(e) => setState({ ...state, tel: e.target.value })}
                      placeholder="phone number"
                    />
                    <br />
                    <label>Email</label>
                    <InputText
                      id="email"
                      className="p-inputtext-sm w-full mb-2"
                      value={state.email || ""}
                      onChange={(e) => setState({ ...state, email: e.target.value })}
                      placeholder="email"
                    />
                    <br />
                    <label>Position</label>
                    <InputText
                      id="position"
                      className="p-inputtext-sm w-full mb-2"
                      value={state.position || ""}
                      onChange={(e) => setState({ ...state, position: e.target.value })}
                      placeholder="position"
                    />
                  </Col>
                </Row>
              </Col>
            </Row>
          </Col>
        </Row>
      </Dialog>
    </>
  );
};

export default ManageUserModal;
