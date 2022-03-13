import React, {useEffect} from "react"
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";

const CustomDataTable = props => {

    useEffect(() => {
        console.log("columns", props.columns)
    }, [props.columns])

    return (
        <div className="mb-5 mt-5 scroll-group container">
            <Row className="border rounded-top pt-1 pb-1"
                 style={{backgroundColor: '#e6ebff', fontSize: "0.85em", fontWeight: "500", minWidth: "888px"}}>
                {props.columns.map((item, index) => <Col key={index}>
                    <div style={item.style}>{item.name}</div>
                </Col>)}
            </Row>
            {props.data.map(item => <Row className="border pt-2 pb-2" key={item.id}
                                         style={{backgroundColor: '#ffffff', minWidth: "888px"}}>
                {props.columns.map((column, index) => <Col key={index}>{item[column.selector]}</Col>)}
            </Row>)}
        </div>
    )
}


export default CustomDataTable