function ClickExample() {
    const showMsg = () => {
        alert("Executed");
    };

    return <button type="submit" onClick={showMsg}>Click</button> 
}

export default ClickExample