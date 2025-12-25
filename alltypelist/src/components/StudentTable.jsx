const StudentTable = () => {
    let students = [
        { id: 1, name: "Alice", age: 20, grade: "A" },
        { id: 2, name: "Bob", age: 22, grade: "B" },
        { id: 3, name: "Charlie", age: 21, grade: "A" },
        { id: 4, name: "David", age: 23, grade: "C" },
    ]

    return (
        <table border={5} cellPadding={10} cellSpacing={0}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Grade</th>
                </tr>
            </thead>
                <tbody>
                    {
                        students.map((student)=>{
                            return (
                                <tr key={student.id}>
                                    <td>{student.name}</td>
                                    <td>{student.age}</td>
                                    <td>{student.grade}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
        </table>
    );
}

export default StudentTable;