"use client"
import React, { useEffect, useState } from "react"
import { Row, Col } from "@/app/components/customComponent"
import { Card } from "primereact"
const Page = (props) => {
  const [state, setState] = useState({
    loading: true,
  })
  useEffect(() => {
    fetchData()
  },[])
  const fetchData = () => {
    setState({ ...state, loading: false })
  }
  return (
    <div>
      <Row>
        <Col md={12}>
          <Card title="ทดสอบ1"></Card>
        </Col>
      </Row>
      <Row>
        <Col md={6} sm={12}>
          <Card title="ทดสอบ2"></Card>
        </Col>
        <Col md={6} sm={12}>
          <Card title="ทดสอบ3"></Card>
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <Card title="ทดสอบ4"></Card>
        </Col>
      </Row>
    </div>
  )
}

export default Page
