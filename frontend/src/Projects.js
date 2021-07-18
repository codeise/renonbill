import React, {useState} from "react"
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import {BoxArrowUp, FolderSymlink} from "react-bootstrap-icons";
import Card from "react-bootstrap/Card";
import {Tab, Tabs} from "react-bootstrap";
import Table from "./Table";
import AddProjectModal from "./AddProjectModal";
import UsersTable from "./UsersTable";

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
const items = [
    {id: 1, name: 'Project1'},
    {id: 2, name: 'Project2'},
    {id: 3, name: 'Project3'},
    {id: 4, name: 'Project4'},
    {id: 5, name: 'Project5'},
]

function Projects() {
    const [show, setShow] = useState(false);

    const handleClose = () => {
        setShow(false)
    };
    const handleShow = () => {
        setShow(true)
    };
    const actions = (
        <Button variant="primary" className="mt-add-button" size="sm" onClick={handleShow}>Add Project</Button>
    );

    return (
        <Container className="pt-3">
            <div className="row">
                {show ? <AddProjectModal handleClose={handleClose}/> : null}
            </div>
            <Card>
                <Card.Body className="h-100">
                    <Tabs defaultActiveKey="projects" id="uncontrolled-tab-example" className="border-bottom mb-3">
                        <Tab eventKey="projects" title="Projects">
                            <Table items={items} columns={columns} actions={actions} title="Projects"
                                   handleShow={handleShow} useZebraStyles />
                        </Tab>
                        <Tab eventKey="users" title="UsersTable">
                            {/*<UsersTable/>*/}
                        </Tab>
                    </Tabs>
                </Card.Body>
            </Card>
        </Container>
    )
}

export default Projects