import React, {useEffect, useRef} from "react"
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import {forEach} from "react-bootstrap/ElementChildren";

const CustomDataTable = ({columns, data}) => {
    const observer = new MutationObserver((mutationList, observer) => {
        /*console.log("mutation callback", mutationList, observer)*/
        setTimeout(() => {
            console.log(mutationList[mutationList.length - 1].target.offsetWidth)
            document.querySelector('.investmentValuesHeaderRow').style.minWidth =
                mutationList[mutationList.length - 1].target.offsetWidth + "px"
        }, 100)
        

    })
    useEffect(() => {
        let tableScrollPart = document.querySelector('.scroll-group')
        if(isOverflown(tableScrollPart)){
            console.log("tableScrollPartOverflow",isOverflown(tableScrollPart))
            let rows = document.getElementById('table').getElementsByClassName('row');
            Object.keys(rows).forEach((r)=>{rows[r].classList.add("rowFloatLeft")})
        }
    })
    function isOverflown(element) {
        return element.scrollHeight > element.clientHeight || element.scrollWidth > element.clientWidth;
    }

    useEffect(() => {
        console.log("start the observation")
        observer.disconnect()
        observer.observe(document.getElementById("table"), {childList: true})
    })

    // useEffect(() => {
    //     if (lastRow && lastRow.current) {
    //         console.log(lastRow.current.offsetWidth + "px")
    //         document.querySelector('.investmentValuesHeaderRow').style.minWidth = lastRow.current.offsetWidth + "px";
    //     }
    // })

    return (
        <div className="mb-5 mt-5 scroll-group container" id="table" style={{display: "block"}}>
            <Row className="border rounded-top pt-1 pb-1 investmentValuesHeaderRow"
                 style={{backgroundColor: '#e6ebff', fontSize: "0.85em", fontWeight: "500"}}>
                {columns.map((item, index) => <Col key={index}>
                    <div style={item.style}>{item.name}</div>
                </Col>)}
            </Row>
            {data.map(item => <Row className="border pt-2 pb-2 investmentValuesRow" key={item.id} id={"inv" + item.id}
                                   style={{backgroundColor: '#ffffff'}}>
                {columns.map((column, index) => <Col key={index}>{item[column.selector]}</Col>)}
            </Row>)}
        </div>
    )
}


export default CustomDataTable