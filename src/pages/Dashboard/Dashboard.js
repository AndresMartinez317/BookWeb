import { useEffect, useState } from "react";
import { Button, Col, Container, Row, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


const Dashboard = () => {
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect( ()=> {
        const fetchEmployees = async () =>{
            try{
                const response = await fetch(`${process.env.REACT_APP_URL}/api/employees`);
                const data = await response.json();

                setEmployees(data);
            }catch (error) {
                console.error("error fetching employees", error.message);
            }
        }

        fetchEmployees();
    },[]);

    const HandleDelete = async (employeeId) => {
        try{
            const response = await fetch(`${process.env.REACT_APP_URL}/api/employee/${employeeId}`,{
                method: "DELETE",
            });

            if(response.ok){
                setEmployees((prevEmployees)=>
                    prevEmployees.filter((employee)=> employee.id !== employeeId)
                )
            }

            console.log("Employee deleted succesfully");
        }catch (error){
            console.error("error deleting user", error.message);
        }

    }

    const HandleUpdate = (employeeId) =>{
        navigate(`/employee/${employeeId}`);
    }

    return(
        <>
        <Container className="mt-5">
            <Row>
                <Col>
                <h1 className="text-center">Employees </h1>
                <Table striped bordered hover responsive >
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>email</th>
                            <th>phone</th>
                            <th>department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                         {employees.map((employee) =>(
                            <tr key={employee.id}>
                                <td>{employee.name}</td>
                                <td>{employee.email}</td>
                                <td>{employee.phone}</td>
                                <td>{employee.department}</td>
                                <td>
                                    <Button variant="outline-secondary" onClick={() => HandleUpdate(employee.id)} >Update </Button>{" "}
                                    <Button variant="outline-danger" onClick={() => HandleDelete(employee.id)} >Delete </Button>
                                </td>

                            </tr>
                         ))}
                    </tbody>
                </Table>
                </Col>
            </Row>
        </Container>
        </>
    )
}
export default Dashboard;