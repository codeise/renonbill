import React, {useState} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import {conditionalRowStyles} from "./common_styles";
import Slider from "@material-ui/core/Slider";
import Form from "react-bootstrap/Form";


function getVarsFromState(state, prefix) {
    return state
}

const NonEnergyBenefitsTab = React.memo(function (props) {
    let tableColumns = [
        {
            name: 'n',
            selector: 'n',
            minWidth: "80px",
            maxWidth: "80px"
        },
        {
            name: 'n dw',
            selector: 'ndw',
        },
        {
            name: 'n flo',
            selector: 'nflo',
        },
        {
            name: 'country',
            selector: 'country',
        },
        {
            name: 'Build. Type',
            selector: 'buildType',
            minWidth: "150px",
            maxWidth: "150px"
        },
        {
            name: 'Year',
            selector: 'year',
        },
        {
            name: '',
            selector: 'none',
            minWidth: "80px",
            maxWidth: "80px"
        }
    ];
    const tableData = [
        {
            n: 1,
            ndw: '2.',
            nflo: '1.',
            country: 'Italy',
            city: 'Roma',
            buildType: 'apartment',
            year: '1991-2005',
            none: '115.',
        },
        {
            n: 2,
            ndw: '5.',
            nflo: '8.',
            country: 'Italy',
            city: 'Torino',
            buildType: 'multistorey',
            year: '>2005',
            none: '90.',
        },
        {
            n: 3,
            ndw: '6.',
            nflo: '1.',
            country: 'Italy',
            city: 'Milano',
            buildType: 'detached house',
            year: '1946-1960',
            none: '125.',
        }
    ]

    let energyBenefitsColumn = [
        {
            name: 'Weight',
            selector: 'weight',
            minWidth: "50px",
            maxWidth: "50px"
        },
        {
            name: 'Dimension to Evaluate',
            selector: 'dimToEval',
            minWidth: "450px",
            maxWidth: "450px"
        },
        {
            name: '',
            selector: 'slide',
            cell: row =>
                    <Slider
                        defaultValue={row.slide}
                        aria-labelledby="discrete-slider-restrict"
                        step={1}
                        min={0}
                        max={100}
                        valueLabelDisplay="auto"
                        marks={marks}
                        /*   track="inverted"*/
                        className="ml-3 mr-3"
                    />

        },
        {
            name: '',
            selector: 'textBox',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.textBox}
                              disabled=""
                              placeholder=""/>
            </div>,
            minWidth: "100px",
            maxWidth: "100px"
        },
    ];
    const energyBenefitsData = [
        {
            weight: 6,
            dimToEval: 'Energy expenses represent an important part of household income',
            slide: '20',
            textBox: '',
        },

    ]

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
                /*   paddingLeft: '8px', // override the cell padding for data cells
                   paddingRight: '8px',*/
            },
        }
    };
    const marks = [
        {
            value: 100,
            label: '100',

        },
        {
            value: 75,
            label: '75 High',
        },
        {
            value: 50,
            label: '50 Medium',
        },
        {
            value: 25,
            label: '25 Low',
        },
        {
            value: 0,
            label: '0',
        },
    ];


    return (
        <div>
            <Row>
                <Col sm="12">
                    <Card className="mt-4">
                        <DataTable
                            data={tableData}
                            columns={tableColumns}
                            customStyles={styles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                    </Card>

                </Col>
                <Col sm="12">
                    <Card className="mt-4">
                        <DataTable
                            data={energyBenefitsData}
                            columns={energyBenefitsColumn}
                            customStyles={styles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                    </Card>

                </Col>
            </Row>
           
        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default NonEnergyBenefitsTab