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
    const default_val = props.default_val ?? (min ?? 0)
    let is_integer_input = props["is_integer_input"] ?? true

    const getNewValue = val => {
        let new_value
        if (is_integer_input) new_value = _parseInputInt(val)
        else new_value = _parseInputFloat(val)
        return new_value
    }

    const isValidInput = text => {
        if(text === "" || text === "-") return true
        return is_integer_input ? !isNaN(parseInt(text)) : !isNaN(parseFloat(text))
    }

    return (
        <Form.Control
            type={"text"}
            size={"sm"}
            onChange={e => {
                if (!onValChange || !isValidInput(e.target.value)) return false
                let new_value = getNewValue(e.target.value)
                const fn = () => onValChange(new_value, e.target.id)

                if (new_value === "") {
                    fn()
                    return false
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
            onBlur={e => {
                if (!onValChange || !isValidInput(e.target.value)) return false

                if (e.target.value === "") {
                    onValChange(getNewValue(default_val), e.target.id)
                }
            }}
            onWheel={e => e.target.blur()}
            {..._.omit(props, ["is_integer_input", "onValChange"])}
        />
    )
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default TextInputControl