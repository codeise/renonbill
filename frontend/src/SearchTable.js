import React, {useEffect} from "react"
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import TextInputControl from "./TextInputControl";
import InlineAutocomplete from 'react-inline-autocomplete';
import 'react-inline-autocomplete/dist/index.css';

const SearchTable = props => {
    const onSelectOptionChange = props.onSelectOptionChange ?? (() => {
    })

    return (
        <div className="mb-5 mt-5 scroll-group container">
            <Row className="border rounded-top pt-1 pb-1"
                 style={{backgroundColor: '#e6ebff', fontSize: "0.85em", fontWeight: "500", minWidth: "888px"}}>
                {props.columns.map((item, index) => {
                        let style = {minWidth: "70px"};
                        if (index === 0) {
                            style = {minWidth: "110px", maxWidth: "110px"};
                        }
                        return <Col key={index}>
                            <div style={style}>{item.name}</div>
                        </Col>
                    }
                )}
            </Row>
            {props.data.map(item => {
                return <Row className="border pt-2 pb-2" key={item.id}
                            style={{backgroundColor: '#ffffff', minWidth: "888px"}}>
                    {props.columns.map((column, index) => {
                        let style = {minWidth: "70px"};
                        let innerComponent = <TextInputControl value={item[column.selector]} min={0}
                                                               is_integer_input={false}
                                                               onValChange={(v, elem_id) =>
                                                                   props.onTextboxInputChange(item.id, column.selector, v)}
                        />
                        if (index === 0) {
                            style = {minWidth: "110px", maxWidth: "110px"}
                            console.log("I AM RENDERING THE SEARCH with", props.dataSource)
                            innerComponent = <InlineAutocomplete
                                key={index}
                                className="inline-autocomplete-example"
                                dataSource={props.dataSource}
                                value={item[column.selector]}
                                caseSensitive={false}
                                onChange={value => props.onSelectInputChange(item.id, column.selector, value)}
                                onSelect={onSelectOptionChange}/>
                        }
                        return <Col key={index}>
                            <div style={style}>
                                {innerComponent}
                                {props.dataSource.length}
                            </div>
                        </Col>
                    })}

                </Row>
            })}
        </div>
    )
}


export default SearchTable