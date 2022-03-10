import React, {useState} from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import {arrayItemUpdateAction} from "./actions";
import AsyncSelect from "react-select/async";

function OurTable(props) {
    const {columns, data} = props
    const [categories, setCategories] = useState(columns)
    console.log("columns", columns)
    console.log("data", data)
    return (
        <div className="mb-5 mt-5 scroll-group container">
            <Row className="border rounded-top pt-1 pb-1"
                 style={{backgroundColor: '#e6ebff', fontSize: "0.85em", fontWeight: "500", minWidth: "888px"}}>
                {categories.map((item, id) => {
                        if (id === 0) {
                            return <Col>
                                <div style={{minWidth: "110px", maxWidth: "110px"}}>{item.name}</div>
                            </Col>
                        }
                        return <Col>
                            <div style={{minWidth: "70px"}}>{item.name}</div>
                        </Col>
                    }
                )}
            </Row>
            {data.map(item => {
                return <Row className="border pt-2 pb-2" style={{backgroundColor: '#ffffff', minWidth: "888px"}}>
                    {columns.map((column, id) => {
                        if (id === 0) {
                            return <Col>
                                <div style={{minWidth: "110px", maxWidth: "110px"}}>
                                    <AsyncSelect
                                        cacheOptions
                                        defaultOptions
                                        components={{
                                            LoadingIndicator: null
                                        }}
                                        key={"name"}
                                        onInputChange={(value, action) => {
                                          console.log("test")
                                        }}
                                        menuPlacement={"top"}
                                    />
                                </div>

                            </Col>
                        }
                        return <Col>
                            <div style={{minWidth: "70px"}}>
                                <Form.Control
                                    type={"text"}
                                    size={"sm"}
                                    onChange={() => console.log("test")}
                                    value={item[column.selector]}
                                />
                            </div>
                        </Col>
                    })}

                </Row>
            })}

        </div>
    )
}

export default OurTable