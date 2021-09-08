import React, {useState} from "react"
import Container from "react-bootstrap/Container";
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import {conditionalRowStyles} from "./common_styles";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import {Tab, Tabs} from "react-bootstrap";
import Header from "./Header";
import DataTable from "react-data-table-component";


function getVarsFromState(state, prefix) {
    return state
}

const Report = React.memo(function (props) {
   const dispatch = props.dispatch
   const state = props.state
   const styles = {
        table: {
            style: {
                backgroundColor: "transparent",
            },
        },
        rows: {
            style: {
                backgroundColor: "transparent",
                minHeight: '26px',
            }
        },
        headCells: {
            style: {
                fontSize: '13px',
                fontWeight: 500,
            },
        },
        headRow: {
            style: {
                backgroundColor: '#e6ebff',
                minHeight: '32px',
            },
        },
        cells: {
            style: {
                backgroundColor: "transparent",
                fontSize: '12px',
            },
        }
    };

    const investmentValues = [
        {
            columnName: "Intervention Costs",
            amount: 689153.5,
            amountPerc: "",
            refundTime: "",
            rate: "",
        },

    ]
    let investment = [
        {
            name: '',
            selector: 'columnName',
        },
        {
            name: 'amount',
            selector: 'amount',
        },
        {
            name: 'amount %',
            selector: 'amountPerc',
        },
        {
            name: 'refund time, yrs.',
            selector: 'refundTime',
        },
        {
            name: 'rate %',
            selector: 'rate',
        },

    ];

    return (
       <Container className="pt-3">
            <Card>
                <Card.Body className="h-100 bgi"
                           style={{backgroundColor: 'rgb(243 243 243)', backgroundImage: "url(/renonbill_home1.jpg)"}}>
                </Card.Body>
                <Card.Body className="h-100 card-min-height" style={{backgroundColor: 'transparent', zIndex: 999}}>
                    <Header dispatch={dispatch} state={state} comboboxVisible={false}/>
                    Test
                      <Card className="mt-4">
                          <DataTable
                                data={investmentValues}
                                columns={investment}
                                customStyles={styles}
                                noHeader={true}
                                conditionalRowStyles={conditionalRowStyles}
                            />
                      </Card>
                </Card.Body>
            </Card>
        </Container>
    )
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default Report