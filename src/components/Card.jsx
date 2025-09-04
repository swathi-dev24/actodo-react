function Card(props)
{
    return(
         <div style={{backgroundColor:props.bgcolor}} className="p-10 text-center border rounded-md m-5 flex-grow" >
            <p className="font-medium text-2xl">{props.title}</p>
            <p className="text-xl">{props.subtitle}</p>
          </div>
    )
}
export default Card