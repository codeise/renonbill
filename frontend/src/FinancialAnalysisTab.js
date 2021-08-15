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
            pv: -2400,
        },
        {
            name: '',
            pv: -1398,
        },
        {
            name: '',
            pv: -3800,
        },
        {
            name: '',
            pv: -1890,

        },
        {
            name: '',
            pv: -3800,
        },
        {
            name: '',
            pv: -3490,
        },
        {
            name: '',
            pv: -1490,
        },
        {
            name: '',
            pv: -890,
        },
        {
            name: '',
            pv: -1790,
        },
        {
            name: '',
            pv: -2790,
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