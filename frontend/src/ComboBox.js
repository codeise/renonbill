import React from "react"
import Form from "react-bootstrap/Form";

function ComboBox(props){
    return(
        <Form.Control size="sm" as="select" onChange={props.onChange ? props.onChange : () => {}}>
            {props.options ? props.options.map((option,i) => <option key={i}>{option}</option>) : null}
        </Form.Control>
    )
}
export default ComboBox