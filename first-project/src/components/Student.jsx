// function Student(props) {
//   return (
//     <h3>
//       Name: {props.name}, Age: {props.age}
//     </h3>
//   );
// }

// export default Student;

function Student({ data }) {
  return (
    <>
      <p>Name: {data.name}</p>
      <p>Email: {data.email}</p>
    </>
  );
}

export default Student;