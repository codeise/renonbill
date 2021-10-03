import React, {useCallback, useEffect, useState} from "react"
import Button from "react-bootstrap/Button";
import Table from "./Table";
import {BoxArrowUp, FolderSymlink, XCircle} from "react-bootstrap-icons";
import {fetch} from "./commonFunctions"
import AddProjectModal from "./AddProjectModal";
import {Redirect} from "react-router-dom";
import {BASE_URL} from "./environment_vars";
import {deleteProject} from "./Services/Project";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import {keyValueUpdateAction, prefixUpdateAction} from "./actions";
import {Project_EquipmentSetup_envelope_default} from "./defaultState";
import {setEnvelopeDefaults} from "./Services/Case";

const customStyles = {
    table: {
        style: {
            backgroundColor: "transparent",
        },
    },
    rows: {
        style: {
            backgroundColor: "transparent",
            minHeight: '40px',
        }
    },
    headCells: {
        style: {
            fontSize: '14px',
            fontWeight: 600,
        },
    },
    headRow: {
        style: {
            backgroundColor: '#e6ebff',
            minHeight: '45px',
        },
    },
    header: {
        style: {
            fontSize: '16px',
            minHeight: '48px',
        },
    },
    cells: {
        style: {
            backgroundColor: "transparent",
            fontSize: '12px',
        },
    }
};

function Projects(props) {
    const MySwal = withReactContent(Swal)
    const prefix = props.prefix + "Projects_";
    const dispatch = props.dispatch
    const state = props.state
    const [show, setShow] = useState(false);
    const projects = state[prefix + "projects"];
    const [redirectProjectID, setRedirectProjectID] = useState(null)
    const constants = props.state["Home_Users_constants"]

    const columns = [
        {
            name: 'ID',
            selector: 'id'
        },
        {
            name: 'Project Name',
            selector: 'name'
        },
        {
            name: 'Open',
            cell: row => <Button variant="success" size="sm" className="rb-icon"
                                 onClick={() => {
                                     if (constants.data) setRedirectProjectID(row.id)
                                     else MySwal.fire({
                                         title: "Operation failed!",
                                         text: "You must upload constants in order to be able to open projects!"
                                     })
                                 }}>
                <FolderSymlink/>
            </Button>,
            allowOverflow: true,
            button: true,

        },
        {
            name: 'Export',
            cell: row => <Button variant="warning" size="sm" className="rb-icon"><BoxArrowUp/></Button>,
            allowOverflow: true,
            button: true,
        },
        {
            name: 'Delete',
            cell: row => <Button variant="danger" size="sm" className="rb-icon"
                                 onClick={() => {
                                     MySwal.fire({
                                         title: 'Are you sure, all cases and the project will be deleted',
                                         showDenyButton: true,
                                         confirmButtonText: 'Yes',
                                         denyButtonText: `No`,
                                     }).then((result) => {
                                         if (result.isConfirmed) {
                                             delProject(row.id)
                                         }
                                     })
                                 }}><XCircle/></Button>,
            allowOverflow: true,
            button: true,
        }];

    const handleClose = () => {
        setShow(false)
    };
    const handleSave = () => {
        fetchProjects().then(() => handleClose())
    }
    const handleShow = () => {
        setShow(true)
    };
    const actions = (
        <Button variant="primary" size="sm" className="rb-button rb-green-button" onClick={handleShow}>Add
            Project</Button>
    );

    const fetchProjects = useCallback(() => {
        return fetch(BASE_URL + 'api/user_projects/' + localStorage.getItem("user_id"),
            "GET", {}, dispatch, prefix + "projects")
    }, [dispatch, prefix])

    useEffect(() => {
        if (dispatch) fetchProjects()
    }, [dispatch, fetchProjects])

    function delProject(id) {
        deleteProject(id).then(r => fetchProjects())
    }

    return (
        redirectProjectID ? <Redirect to={"/project/" + redirectProjectID}/> : (
            (projects && !projects.isLoading) ?
                <div>
                    <div className="row">
                        {show ? <AddProjectModal dispatch={dispatch}
                                                 handleClose={handleClose} handleSave={handleSave}/> : null}
                    </div>

                    <Table selectableRows={false} data={projects.data} columns={columns} actions={actions}
                           title="Projects"
                           handleShow={handleShow}
                           customStyles={customStyles}
                    />
                </div>
                : null)
    )
}

export default Projects
