import React, { useEffect, useState } from "react"
import { Dialog, Button, InputText } from "primereact"
import { RoleModel, PermissionModel } from "@/app/models"
import { Row, Col } from "@/app/components/customComponent"
import Swal from "sweetalert2"
const role_model = new RoleModel()
const permission_model = new PermissionModel()
const PermissionManageModal = (props) => {
  const [state, setState] = useState({
    header: "เพิ่มข้อมูลสิทธ์การใช้งาน",
    role_id: "",
    role_name: "",
    role: [],
    permission: [],
    checkIns: 0,
  })
  const thclass = `border-1 border-300`

  useEffect(() => {
    fetchData()
  }, [props.isShow])
  const fetchData = async () => {
    if(props.isShow){
    let role = await role_model.getRoleById({ role_id: props.id })
    let { role_id, role_name } = role.data[0] || {}
    let permission = await permission_model.getPermissionBy({ role_id })
    setState({
      ...state,
      header: role.data.length > 0 ? "แก้ไขข้อมูลสิทธิ์การใช้งาน" : "เพิ่มข้อมูลสิทธิ์การใช้งาน",
      checkIns: role.data.length > 0 ? 1 : 0,
      role_id,
      role_name,
      permission: permission.data,
    })
  }
  }

  const _onSubmit = () => {
    const dataObject = {
      role_id: state.role_id,
      role_name: state.role_name,
      permissions: state.permission.map((item) => ({
        role_id: state.role_id,
        menu_id: item.menu_id,
        permission_view: item.permission_view ? 1 : 0,
        permission_insert: item.permission_insert ? 1 : 0,
        permission_update: item.permission_update ? 1 : 0,
        permission_delete: item.permission_delete ? 1 : 0,
      })),
    }
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value) {
        let res
        state.checkIns === 0
          ? (res = await permission_model.insertPermission(dataObject))
          : (res = await permission_model.updatePermissionById(dataObject))
        checkRequire(res.require)
      }
    })
  }
  const checkRequire = (res) => {
    if (res === true) {
      Swal.fire({
        title: state.checkIns === 0 ? "Added !" : "Updated !",
        text: "",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      }).then((v) => {
        props.onSave();
      })
    } else {
      setState({ ...state, loading: false })
      Swal.fire({
        title: "เกิดข้อผิดพลาด !",
        text: "ไม่สามารถดำเนินการได้ !",
        icon: "error",
      })
    }
  }

  const _checkedAll = (e, permissionType) => {
    const { checked } = e.target
    let { permission } = state
    permission.forEach((item) => {
      if (permissionType === "view") {
        item.permission_view = checked

        if (!checked) {
          item.permission_insert = false
          item.permission_update = false
          item.permission_delete = false
        }
      } else {
        if (checked) item.permission_view = checked

        if (permissionType === "insert") {
          item.permission_insert = checked
        } else if (permissionType === "update") {
          item.permission_update = checked
        } else if (permissionType === "delete") {
          item.permission_delete = checked
        }
      }
    })

    setState({ ...state, permission })
  }

  const _checkedItem = (e, idx, permissionType) => {
    const { checked } = e.target
    let { permission } = state
    if (permissionType === "view") {
      permission[idx].permission_view = checked

      if (!checked) {
        permission[idx].permission_insert = false
        permission[idx].permission_update = false
        permission[idx].permission_delete = false
      }
    } else {
      if (checked) permission[idx].permission_view = checked

      if (permissionType === "insert") {
        permission[idx].permission_insert = checked
      } else if (permissionType === "update") {
        permission[idx].permission_update = checked
      } else if (permissionType === "delete") {
        permission[idx].permission_delete = checked
      }
    }

    setState({ ...state, permissions: permission })
  }
  const handleClose = () => props.onClose()
  return (
    <Dialog
      header={state.header}
      visible={props.isShow}
      style={{ width: "85vh", height: "54vh" }}
      onHide={() => handleClose()}
      draggable={false}
      footer={() => (
        <>
          <Button type="submit" severity="primary" className={"m-1 h-2rem"} label="บันทึก" onClick={_onSubmit} />
          <Button type="" severity="secondary" outlined className={"m-1 h-2rem"} label="ยกเลิก" onClick={handleClose} />
        </>
      )}
    >
      <Row>
        <Col md={6}>
          <label>ชื่อสิทธิ์การใช้งาน</label>
          <br />
          <InputText
            id="username"
            className="p-inputtext-sm w-full h-2rem"
            value={state.role_name || ""}
            onChange={(e) => setState({ ...state, role_name: e.target.value })}
            placeholder="ชื่อสิทธิ์การใช้งาน.-"
          />
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <table className="p-datatable-table table-bordered">
            <thead className="">
              <tr>
                <th rowSpan={2} className={`${thclass}`}>
                  #
                </th>
                <th className={`${thclass}`} rowSpan={2}>
                  เมนู
                </th>
                <th className={`${thclass}`} width={90}>
                  <label className="m-0">เรียกดู</label>
                </th>
                <th className={`${thclass}`} width={90}>
                  <label className="m-0">เพิ่ม</label>
                </th>
                <th className={`${thclass}`} width={90}>
                  <label className="m-0">เเก้ไข</label>
                </th>
                <th className={`${thclass}`} width={90}>
                  <label className="m-0">ลบ</label>
                </th>
              </tr>
              <tr>
                <th className={`${thclass}`} width={90}>
                  <label className="m-0">
                    <input type="checkbox" onChange={(e) => _checkedAll(e, "view")} />
                  </label>
                </th>
                <th className={`${thclass}`} width={90}>
                  <label className="m-0">
                    <input type="checkbox" onChange={(e) => _checkedAll(e, "insert")} />
                  </label>
                </th>
                <th className={`${thclass}`} width={90}>
                  <label className="m-0">
                    <input type="checkbox" onChange={(e) => _checkedAll(e, "update")} />
                  </label>
                </th>
                <th className={`${thclass}`} width={90}>
                  <label className="m-0">
                    <input type="checkbox" onChange={(e) => _checkedAll(e, "delete")} />
                  </label>
                </th>
              </tr>
            </thead>
            <tbody>
              {state.permission.map((item, idx) => {
                let display_menus = []
                display_menus.push(
                  <tr key={idx}>
                    <td className={`${thclass} text-center`}>{idx + 1}</td>
                    <td className={thclass}>{item.menu_name}</td>
                    <td className={`${thclass} text-center`}>
                      <input type="checkbox" checked={item.permission_view} onChange={(e) => _checkedItem(e, idx, "view")} />
                    </td>
                    <td className={`${thclass} text-center`}>
                      <input type="checkbox" checked={item.permission_insert} onChange={(e) => _checkedItem(e, idx, "insert")} />
                    </td>
                    <td className={`${thclass} text-center`}>
                      <input type="checkbox" checked={item.permission_update} onChange={(e) => _checkedItem(e, idx, "update")} />
                    </td>
                    <td className={`${thclass} text-center`}>
                      <input type="checkbox" checked={item.permission_delete} onChange={(e) => _checkedItem(e, idx, "delete")} />
                    </td>
                  </tr>
                )

                return display_menus
              })}
            </tbody>
          </table>
        </Col>
      </Row>
    </Dialog>
  )
}

export default PermissionManageModal
