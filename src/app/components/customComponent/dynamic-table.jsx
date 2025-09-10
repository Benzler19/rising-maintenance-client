import React, { useEffect, useState } from "react"
import { DataTable, Column, Button, Sidebar, Tag } from "primereact"
const Dynamictable = (props) => {
  const [visibleRight, setVisibleRight] = useState(false)
  const [newData, setNewData] = useState([])
  const onRowSelect = (tableId, firstColumn) => {
    if (props.detail) {
      props.detail({
        tableId,
        firstColumn,
      })
    }
  }
  const handleUpdate = (tableId, firstColumn) => {
    props.isUpdate({
      tableId,
      firstColumn,
    })
  }
  const handleDelete = (tableId, firstColumn) => {
    props.isDelete({
      tableId,
      firstColumn,
    })
  }
  const notShow = { display: "none" }
  const statusBodyTemplate = (item, event) => {
    return <Tag value={event[item] == 1 ? "ใช้งาน" : "ไม่ใช้งาน"} severity={getSeverity(event[item])}></Tag>
  }

  const getSeverity = (item) => {
    switch (item) {
      case 1 || true:
        return "success"

      case 2 || false:
        return "danger"

      default:
        return null
    }
  }
  return (
    <div>
      <style>
        {`
          .p-datatable .p-datatable-loading-overlay {
            background: transparent;
            box-shadow: none;
          }
        `}
      </style>
      <DataTable
        size={"small"}
        loading={props.loading}
        header={props.header}
        value={props.data}
        tableStyle={{ minWidth: "max-content" }}
        responsiveLayout="stack"
        paginator
        stripedRows
        rows={7}
        selectionMode="single"
        onRowSelect={onRowSelect}
      >
        {props.dataTableValue.row?.map((item, idx) =>
          item.indexOf("status") >= 0 ? (
            <Column key={idx} sortable header={props.dataTableValue.column[idx]} body={(e) => statusBodyTemplate(item, e)} />
          ) : (
            <Column key={idx} field={item} sortable header={props.dataTableValue.column[idx]} />
          )
        )}
        <Column
          body={(row) => {
            let id = row[Object.keys(row)[0]]
            return (
              <>
                <Button
                  className="h-1rem w-2rem"
                  style={props.canUpdate ? null : notShow}
                  icon="pi pi-pencil"
                  text
                  severity="success"
                  aria-label="Search"
                  onClick={(e) => {
                    handleUpdate(id, Object.keys(row)[0])
                  }}
                />
                <Button
                  className="h-1rem w-2rem"
                  style={props.canDelete ? null : notShow}
                  icon="pi pi-trash"
                  text
                  severity="danger"
                  aria-label="Search"
                  onClick={(e) => {
                    handleDelete(id, Object.keys(row)[0])
                  }}
                />
              </>
            )
          }}
          header="Manage"
        />
      </DataTable>
      {/* <Sidebar visible={visibleRight} position="right" onHide={() => setVisibleRight(false)}>
        <h2>ทดสอบ</h2>
        {props.dataTableValueDetail != "" && props.dataTableValueDetail != null
          ? props.dataTableValueDetail.row?.map((item, index) => (
              <p key={index}>
                {props.dataTableValueDetail.column[index]} : {newData[item]}
              </p>
            ))
          : null}
      </Sidebar> */}
    </div>
  )
}

export default Dynamictable
