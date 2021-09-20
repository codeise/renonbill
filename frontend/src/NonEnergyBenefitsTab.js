import React from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import {conditionalRowStyles} from "./common_styles";
import Slider from "@material-ui/core/Slider";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";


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

    // let ifActions = false;
    let energyBenefitsColumn = [
        {
            name: 'Weight',
            selector: 'weight',
            cell: row => (row.weight !== '' ? (<div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.weight}
                              disabled=""
                              placeholder=""/>
            </div>) : ""),
            minWidth: "100px",
            maxWidth: "100px"
        },
        {
            name: 'Dimension to Evaluate',
            selector: 'dimToEval',
            minWidth: "320px",
            maxWidth: "320px",
            wrap: 'yes'
        },
        {
            name: '',
            selector: 'slide',
            cell: row => (row.slide !== '' ?
                (<Slider
                    defaultValue={parseInt(row.slide)}
                    aria-labelledby="discrete-slider-restrict"
                    step={1}
                    min={0}
                    max={100}
                    valueLabelDisplay="auto"
                    marks={marks}
                    /*   track="inverted"*/
                    className="ml-3 mr-4"
                />) : "")
            ,
            style: {marginBottom: '7px', marginTop: '12px'}
        },
        {
            name: '',
            selector: 'textBox',
            cell: row => (row.textBox !== '' ? (<div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.textBox}
                              disabled=""
                              placeholder=""/>
            </div>) : ""),
            minWidth: "100px",
            maxWidth: "100px"
        },
        {
            name: '',
            selector: 'actions',
            cell: row => (row.actions === "Edit" ? (<div className="mt-1 mb-1"><Button
                    className="rb-button rb-purple-button width-65">{row.actions}</Button></div>) : ("")
                || row.actions === "Cancel" ? (<div className="mt-1 mb-1"><Button
                    className="rb-button rb-red-button width-65">{row.actions}</Button></div>) : ""

            )
            ,
            minWidth: "120px",
            maxWidth: "120px"
        },
    ];
    const energyBenefitsData = [
        {
            weight: 6,
            dimToEval: 'Energy expenses represent an important part of household income',
            slide: '30',
            textBox: 5.1,
            actions: 'Edit'
        },
        {
            weight: 5,
            dimToEval: 'Market reflects higher prices for energy efficient buildings',
            slide: '29',
            textBox: 4.1,
            actions: 'Cancel'
        },
        {
            weight: 1,
            dimToEval: 'Energy efficiency is promoted by mass media and in legislation',
            slide: '76',
            textBox: 2.9,
        },
        {
            weight: 7,
            dimToEval: 'Energy price increases fast',
            slide: '26',
            textBox: 4.9,
        },
        {
            weight: 2,
            dimToEval: 'Penalties/restrictions (e.g higher tax rate) are applied for non-energy efficient properties',
            slide: '78',
            textBox: 5.6,
        },
        {
            weight: 3,
            dimToEval: 'The considered property achieves passive house standard',
            slide: '80',
            textBox: 8.7,
        },
        {
            weight: 3,
            dimToEval: 'The increase in comfort of the energy efficient property is relevant',
            slide: '90',
            textBox: 9.7,
        }
    ]

    let resultsColumn = [
        {
            name: '',
            selector: 'type',
        },
        {
            name: 'selected',
            selector: 'selected',
            cell: row => <div className="mt-1 mb-1 d-flex">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.selected}
                              disabled=""
                              placeholder=""/>
                <div className="mt-2 ml-3">€</div>
            </div>
        },
        {
            name: 'all',
            selector: 'all',
            cell: row => <div className="mt-1 mb-1 d-flex">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.all}
                              disabled=""
                              placeholder=""/>
                <div className="mt-2 ml-3">€</div>
            </div>
        },
        {
            name: 'Score (0...100)',
            selector: 'score',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.score}
                              disabled=""
                              placeholder=""/>
            </div>
        },
        {
            name: 'Total Score (0...100)',
            selector: 'totalScore',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.totalScore}
                              disabled=""
                              placeholder=""/>
            </div>
        },
    ]
    const resultData = [
        {
            type: 'investment cost',
            selected: 174366.1,
            all: 689153.5,
            score: 41,
            totalScore: 47.3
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
                <Col sm="12">
                    <Card className="mt-4">
                        <DataTable
                            data={resultData}
                            columns={resultsColumn}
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