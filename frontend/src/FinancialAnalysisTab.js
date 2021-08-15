import React, {useEffect} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import {
    BarChart,
    Bar,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ReferenceLine,
    ResponsiveContainer,
} from 'recharts';

function FinancialAnalysisTab(props) {
    const negativeData = [
        {
            name: '',
            pv: -3000,
        },
        {
            name: '',
            pv: -3100,
        },
        {
            name: '',
            pv: -3150,
        },
        {
            name: '',
            pv: -3150,

        },
        {
            name: '',
            pv: -3100,
        },
        {
            name: '',
            pv: -3000,
        },
        {
            name: '',
            pv: -2800,
        },
        {
            name: '',
            pv: -2650,
        },
        {
            name: '',
            pv: -2500,
        },
        {
            name: '',
            pv: -2300,
        },
        {
            name: '',
            pv: -2100,
        },
        {
            name: '',
            pv: -1900,
        },
        {
            name: '',
            pv: -1600,
        },
        {
            name: '',
            pv: -1200,
        },
        {
            name: '',
            pv: -1000,
        },
        {
            name: '',
            pv: -1900,
        },
        {
            name: '',
            pv: -2400,
        },
        {
            name: '',
            pv: -2800,
        },
        {
            name: '',
            pv: -3400,
        },
        {
            name: '',
            pv: -4000,
        },
    ];


    return (
        <div><Row>
            <Col sm="5">

                    <BarChart
                        width={400}
                        height={300}
                        data={negativeData}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name"  tick={false}/>
                        <YAxis domain={[-4500,-500]}/>
                        <Tooltip />
                        <ReferenceLine y={0} stroke="#000" />
                        <Bar dataKey="pv" fill="#8884d8" />
                    </BarChart>
            </Col>
            <Col sm="5">
                hello
            </Col>
        </Row></div>
    )
}

export default FinancialAnalysisTab