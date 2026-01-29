import Rightcard from "./Rightcard";







const Right=(props)=>{


    return(
        <div id="rig" className="h-full p-4 w-3/4 flex flex-nowrap gap-10 overflow-x-auto rounded-4xl ">
        {
            props.user.map((el,idx)=>{
                return <Rightcard key={idx} id={idx+1} img={el.img} ta={el.tag} color={el.color} />
            })
        }
        
        
        </div>
    )
}


export default Right;