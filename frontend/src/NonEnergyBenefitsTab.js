import React, {useState} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import {conditionalRowStyles} from "./common_styles";
import Slider from "@material-ui/core/Slider";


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
            value: 0,
            label: '0°C',
        },
        {
            value: 20,
            label: '20°C',
        },
        {
            value: 37,
            label: '37°C',
        },
        {
            value: 100,
            label: '100°C',
        },
    ];

    function valuetext(value) {
        return `${value}°C`;
    }

    function valueLabelFormat(value) {
        return marks.findIndex((mark) => mark.value === value) + 1;
    }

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
                    <Card>
                        <Card.Body>
                            <label htmlFor="customRange1">Example range</label>
                            <input type="range" className="custom-range" id="customRange1"/>
                        </Card.Body>
                    </Card>
                    <Card>
                        <Card.Body>
                            <Slider
                                defaultValue={20}
                                valueLabelFormat={valueLabelFormat}
                                getAriaValueText={valuetext}
                                aria-labelledby="discrete-slider-restrict"
                                step={null}
                                valueLabelDisplay="auto"
                                marks={marks}
                            />
                        </Card.Body>
                    </Card>

                </Col>
            </Row>
        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default NonEnergyBenefitsTab