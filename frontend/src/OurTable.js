import React, {useEffect, useState} from "react";
import {
    getPropsAreEqualFunction,
} from "./commonFunctions";
import Row from "react-bootstrap/Row";
import {Cell} from "recharts";
import {Table} from "antd";


const OurTable = React.memo(function (props) {
    return <div>
        <table>
            <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
            </tr>
            <tr>
                <td>Anom</td>
                <td>19</td>
                <td>Male</td>
            </tr>
            <tr>
                <td>Megha</td>
                <td>19</td>
                <td>Female</td>
            </tr>
        </table>
    </div>
})

export default OurTable