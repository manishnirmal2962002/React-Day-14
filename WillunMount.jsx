

//===================================(25/03/2026)============================================================================
import React ,{memo} from "react";

const WillunMount = (props) =>{

console.log(props);
  console.log("inner component",props.data)
  return(
  <>
  <h2>AgainWork Component</h2>
  </>
  )}
export default memo(WillunMount)
// export default WillunMount;