import React from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import AsyncSelect from "react-select/async";
import {arrayItemUpdateAction} from "./actions";
import TextInputControl from "./TextInputControl";

const OurTable = ({columns, data, loadOptions, onSelectInputChange, onTextboxInputChange}) => {
    return (
        <div className="mb-5 mt-5 scroll-group container">
            <Row className="border rounded-top pt-1 pb-1"
                 style={{backgroundColor: '#e6ebff', fontSize: "0.85em", fontWeight: "500", minWidth: "888px"}}>
                {columns.map((item, id) => {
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
                    {columns.map((column, index) => {
                        if (index === 0) {
                            return <Col>
                                <div style={{minWidth: "110px", maxWidth: "110px"}}>
                                    <AsyncSelect
                                        cacheOptions
                                        defaultOptions
                                        loadOptions={loadOptions}
                                        components={{LoadingIndicator: null}}
                                        key={index}
                                        value={item[column.selector]}
                                        onInputChange={(value, action) => onSelectInputChange(item.id, column.selector, value)}
                                        menuPlacement={"top"}
                                    />
                                </div>

                            </Col>
                        }
                        return <Col>
                            <div style={{minWidth: "70px"}}>
                                <TextInputControl value={item[column.selector]} min={0} is_integer_input={false}
                                                  onValChange={(v, elem_id) => onTextboxInputChange(item.id, column.selector, v)}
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