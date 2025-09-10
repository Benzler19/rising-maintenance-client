"use-client"
import React, { useEffect, useState } from "react"
import { Sidebar } from "primereact/sidebar"
import { DeviceModel, CustomerModel } from "@/app/models"
const device_model = new DeviceModel()
const customer_model = new CustomerModel()
const DetailSidebar = (props) => {
  const [state, setState] = useState({
    device_history: [],
    customer: [],
    address_desc: "",
    customer_name: "",
  })
  const onClose = () => props.onClose()
  useEffect(() => {
    const fetchData = async () => {
      let device_history = await device_model.getDeviceHistoryById({ device_id: props.id.device_id })
      let customer = await customer_model.getCustomerById({ customer_id: props.id.customer_id })
      let { address_desc, customer_name } = customer.data[0] || {}
      setState({ ...state, device_history: device_history.data, customer: customer.data, address_desc, customer_name })
    }
    fetchData()
  }, [props.id])
  return (
    <Sidebar visible={props.isShow} position="right" onHide={onClose} header={<h2 className="text-2xl m-0">History Detail</h2>}>
      <div className="flex  justify-content-center">
        <div>
          <div>
            <h4 className="text-center m-0">customer</h4>
            <label>{state.customer_name}</label>
          </div>
          <div className="flex flex-column">
            <h4 className="text-center m-0 mt-2">address</h4>
            <label>{state.address_desc}</label>
          </div>
        </div>
      </div>
      <div>
        <table className="mt-4 w-full text-center " style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th className="text-sm bg-indigo-800 text-white">Last Service</th>
              <th className="text-sm bg-indigo-800 text-white">technician</th>
            </tr>
          </thead>
          <tbody>
            {state.device_history.map((item, idx) => 
              <tr className={`${(idx + 1) % 2 === 0 ? "bg-blue-100" : ""}`} key={idx}>
                <td className="text-sm">{item.last_service}</td>
                <td className="text-sm">{item.technician}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Sidebar>
  )
}

export default DetailSidebar
