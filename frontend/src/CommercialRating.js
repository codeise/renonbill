import Card from "react-bootstrap/Card";
import DataTable from "react-data-table-component";
import {conditionalRowStyles, project_styles} from "./common_styles";
import React from "react";
import {dispatchSetField, getPropsAreEqualFunction} from "./commonFunctions";
import TextInputControl from "./TextInputControl";

function getVarsFromState(state, prefix) {
    return {
        temporaryCase: state["Project_EditCase_temporaryCase"],
        project_params: state["Project_params"]
    }
}

const CommercialRating = React.memo(function (props) {
    const state = getVarsFromState(props.state)
    const {dispatch} = props
    const {churn_rate, churn_rate_95, default_churn_rate, default_churn_rate_95} = state["temporaryCase"]
    const {confidence_level} = state["project_params"]

    const rateColumns = [
        {
            name: '',
            selector: 'columnName',
        },
        {
            name: 'Churn Rate',
            selector: 'churnRate',
            cell: row => <div className="mt-1 mb-1">
                <TextInputControl min={0} is_integer_input={false} value={row.churnRate}
                                  onValChange={(v, id) => dispatchSetField(dispatch,
                                      "Project_EditCase_temporaryCase", "churn_rate", v)}/>
            </div>
        },
        {
            name: 'Default Rate',
            selector: 'defaultRate',
            cell: row => <div className="mt-1 mb-1">
                <TextInputControl min={0} is_integer_input={false} value={row.defaultRate}
                                  onValChange={(v, id) => dispatchSetField(dispatch,
                                      "Project_EditCase_temporaryCase", "default_rate", v)}/>
            </div>
        }
    ];

    const rateData = [
        {
            columnName: 'exp. val',
            churnRate: churn_rate,
            defaultRate: default_churn_rate,
        },
        {
            columnName: `${confidence_level} c.b.`,
            churnRate: churn_rate_95,
            defaultRate: default_churn_rate_95,
        },
    ]

    return <Card className="small-border-radius">
        <Card.Header className="my-card-header bold-headers">
            Commercial Rating
        </Card.Header>
        <Card.Body>
            <Card>
                <DataTable
                    data={rateData}
                    columns={rateColumns}
                    customStyles={project_styles}
                    noHeader={true}
                    conditionalRowStyles={conditionalRowStyles}
                />
            </Card>
        </Card.Body>
    </Card>
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default CommercialRating