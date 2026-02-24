import React from 'react';
import Emp from './Emp';
import { Table, Container } from 'react-bootstrap';

const Employee = () => {
    console.log(
        "emp:", Emp
    )

    return (
        <container>
            <h1 className='text-center mt-2'>Employee Information</h1>
            <hr />
            <Table bordered className='mt-5 text-center'>
                <thead>
                    <tr>
                        <th>Emp Id</th>
                        <th>Emp Name</th>
                        <th>Location</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        Emp.map((data) => (
                            <tr key={data.id}>
                                <td>{data.id}</td>
                                <td>{data.name}</td>
                                <td>{data.location}</td>
                            </tr>

                        ))
                    }
                </tbody>
            </Table>
        </container>
    );
}

export default Employee