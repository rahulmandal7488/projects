const List = () => {
    let fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];
    return (
        <ul>
            {
                fruits.map((fruit, ind)=>{
                    return <li key={ind}>{fruit}</li>
                })
            }
        </ul>
    );
};

export default List;