import { useEffect, useState } from "react";
import "./postEmployee.css";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

const UpdateEmployee = () =>{
    const {id} =useParams();
    const navigate = useNavigate();
     const [formData, setFormData] = useState({
            name: "",
            email: "",
            phone:"",
            department:""
        })
    
    const handleImputChange = (event) =>{
        const{name,value} = event.target;
        setFormData({
            ...formData,
            [name]:value,
        })
    };

    useEffect(() =>{
        const fetchEmployee = async () =>{
            try {
                const response = await fetch(`${process.env.REACT_APP_URL}/api/employee/${id}`);
                const data = await response.json();
                setFormData(data);
            } catch (error) {
                console.error("Error fetching user", error.message);
            }
        }
        fetchEmployee();
    },[id]);

    const HandleSubmit = async(e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${process.env.REACT_APP_URL}/api/employee/${id}`,{
                method: 'PATCH',
                headers: {"Content-type" :"application/json"},
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            console.log("user updated", data);

            navigate('/')

        } catch (error) {
            console.error("error Updating user", error.message);
        }
    }


    return (
    <>
        <div className="center-form">
            <h1>Edit Employee</h1>
            <Form onSubmit={HandleSubmit}>
                <Form.Group controlId="formBasicName">
                   <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={handleImputChange}
                    />
                </Form.Group>
                <Form.Group controlId="formBasicName">
                   <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleImputChange}
                    />
                </Form.Group>
                <Form.Group controlId="formBasicName">
                   <Form.Control
                    type="text"
                    name="phone"
                    placeholder="Enter phone"
                    value={formData.phone}
                    onChange={handleImputChange}
                    />
                </Form.Group>
                <Form.Group controlId="formBasicName">
                   <Form.Control
                    type="text"
                    name="department"
                    placeholder="Enter department"
                    value={formData.department}
                    onChange={handleImputChange}
                    />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100">Edit Employee </Button>
            </Form>
        </div>
        </>
    )

}

export default UpdateEmployee;