import React from "react";
import Form from "react-bootstrap/Form";
import {
    _parseInputFloat,
    _parseInputInt,
    getPropsAreEqualFunction,
    minMaxValidation,
    minValidation
} from "./commonFunctions";
import _ from "lodash"

function getVarsFromState(state, prefix) {
    return {}
}

function getPrefix(prefix) {
    return prefix
}

const TextInputControl = React.memo(function (props) {
    const {onValChange, min, max} = props
    let is_integer_input = props["is_integer_input"] ?? true
    return (
        <Form.Control
            type={"number"}
            size={"sm"}
            onChange={e => {
                let new_value
                if (is_integer_input) new_value = _parseInputInt(e.target.value)
                else new_value = _parseInputFloat(e.target.value)
                const fn = () => onValChange(new_value, e.target.id)

                if (new_value === "") {
                    fn()
                    return
                }
                if (min !== undefined && max !== undefined) {
                    minMaxValidation(fn, new_value, min, max)
                } else if (min !== undefined) {
                    minValidation(fn, new_value, min)
                } else if (max !== undefined) {
                    minValidation(fn, new_value, max)
                } else {
                    fn()
                }
            }}
            onWheel={e => e.target.blur()}
            {..._.omit(props, ["is_integer_input", "onValChange"])}
        />
    )
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default TextInputControl