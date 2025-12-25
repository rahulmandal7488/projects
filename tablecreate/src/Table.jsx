import React from "react";
import TableRow from "./TableRow";

export default function Table() {
  let student = [{id:101, name:"Rahul Kumar", email:"rahulma7@gmial.com"},
                 {id:102, name:"Ratan Kumar", email:"ratn4@gmail.com"}
                ];
  return (
    <table border={1} className="border-collapse border border-black w-full">
        <thead>
            <tr>
                <td>Id</td>
                <td>Name</td>
                <td>Email</td>
            </tr>
        </thead>
        <tbody>
            {student.map(({id, name, email})=>{
                return <TableRow id={id} name={name} email={email} />
            })};
        </tbody>
    </table>
  );
}
