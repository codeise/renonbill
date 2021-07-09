import React, {useEffect, useState} from "react"
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Table from "./Table";
import AddProjectModal from "./AddProjectModal";
import {BoxArrowUp, FolderSymlink} from "react-bootstrap-icons";
import {Tab, Tabs} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import UsersTable from "./UsersTable";
import {fetch} from "./commonFunctions"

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
        cell: row => <Button variant="success" size="sm"><FolderSymlink/></Button>,
        allowOverflow: true,
        button: true,
        width: '56px', // custom width for icon button
    },
    {
        cell: row => <Button variant="warning" size="sm"><BoxArrowUp/></Button>,
        allowOverflow: true,
        button: true,
        width: '56px', // custom width for icon button
    }];

function Projects(props) {
    const prefix = "Projects_";
    const [show, setShow] = useState(false);

    const handleClose = () => {setShow(false)};
    const handleSave = () => {fetchProjects().then(() => handleClose())}
    const handleShow = () => {setShow(true)};
    const actions = (
        <Button variant="primary" className="mt-add-button" size="sm" onClick={handleShow}>Add Project</Button>
    );
    const projects = props.state ? props.state[prefix + "projects"] : null;

    function fetchProjects(){
        return fetch('http://127.0.0.1:8000/api/projects/', "GET", {}, props.dispatch,
            prefix + "projects")
    }

    useEffect(() => {
        if (props.dispatch) fetchProjects()
    }, [props.dispatch])

    return (
        (projects && !projects.isLoading) ? <div className="gray-background vh-100">
            <Container>
                <div className="row">
                    {show ? <AddProjectModal dispatch={props.dispatch}
                                             handleClose={handleClose} handleSave={handleSave}/> : null}
                </div>
                <Card className="mt-3">
                    <Card.Body className="h-100">
                        <Tabs defaultActiveKey="projects" id="uncontrolled-tab-example" className="border-bottom">
                            <Tab eventKey="projects" title="Projects">
                                <Table items={projects.data} columns={columns} actions={actions} title="Projects"
                                       handleShow={handleShow}/>
                            </Tab>
                            <Tab eventKey="users" title="Users">
                                <UsersTable/>
                            </Tab>
                        </Tabs>
                    </Card.Body>
                </Card>

            </Container>
        </div> : null
    )
}

export default Projects