import Header from "../components/Header";
import Card from "../components/Card";
import TodoContainer from "../components/TodoContainer";
import { useLocation } from "react-router-dom";
function Landing() 
{
  const data = useLocation()
  return (
    <div className="bg-black p-10">
      <div className="bg-[#EFEFEF] p-10 border rounded-md my-5">
          <Header username={data.state.user}/>

          <div className="flex justify-between flex-wrap">
            <Card bgcolor={"#8272DA"} title={"24"} subtitle={"Chennai"}/>
            <Card bgcolor={"#FD6663"} title={"August 9"} subtitle={"21:42:19"}/>
            <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"}/>
          </div>

          <TodoContainer/>
      </div>
    </div>
  )  
  }

export default Landing;
