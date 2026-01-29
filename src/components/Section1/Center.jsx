import Left from "./Left";
import Right from "./Right"



const Center=(props)=>{
    return(
        <div className="h-[90vh] py-10 px-16 flex items-center gap-10 ">
           <Left />
           <Right user={props.user} />
        </div>
    )
}


export default Center;