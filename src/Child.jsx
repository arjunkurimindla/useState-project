

const Child = ({count,counter}) => {

    const inc = () => {
        counter(count + 1);
     };

    const dec = () => {
        counter(count - 1);
    };

    const rst = () => {
        counter(0);
    }
    
    return(
         <div>
      <p>{count}</p>
      <button onClick={inc}>Increase</button>
      <button onClick={dec}>Decrease</button>
      <button onClick={rst}>Reset</button>
    </div>
    );
};
export default Child;