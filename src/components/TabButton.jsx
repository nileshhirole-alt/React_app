// export default function TabButton({children}) {
//     return <li><button>{children}</button></li>
// }

// export default function TabButton({props}) {
//     return <li><button>{props.children}</button></li>
// }

export default function TabButton({ children, onSelect }) {
  // function handleClick (){
  //     console.log('Hello world')
  // }

  return (
    // <li>
    //   <button onClick={handleClick}>{label}</button>
    // </li>
    <li>
      <button onClick={onSelect}>{children}</button>
    </li>
  );
}
