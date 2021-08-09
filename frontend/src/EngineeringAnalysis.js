import React, {useEffect, useState} from "react"
import Form from "react-bootstrap/Form";
import {dispatchSetField} from "./commonFunctions";

function EngineeringAnalysis(props) {
    return (
        <div>
            <button>Run</button>
            <div style={{width: "50px"}} className="ml-2 mr-3">
                <Form.Control disabled={props.inputsDisabled} value={"boo"}
                              // onChange={e => dispatchSetField(props.dispatch, prefix, "numberOfFloors", e.target.value)}
                              className="input-style"
                              size="sm" type="text" placeholder="0"/>
            </div>
            <Form.Label className="pr-0 pt-0">
                Num of Floors
            </Form.Label>
        </div>
    );
}

export default EngineeringAnalysis