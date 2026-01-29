





const Rightcardcontent=(props)=>{


    return(
        <div className="absolute top-0 left-0 h-full w-full  p-6 flex flex-col justify-between">
        <h2 className="bg-white  h-10 w-10  rounded-full flex justify-center items-center font-bold text-xl">
         {props.id}
        </h2>

        <div>
          <p className="text-lg leading-normal text-white font-bold mb-8">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione
            explicabo sapiente placeat officiis?
          </p>
          <div className="flex justify-between">
            <button style={{background:props.color}} className=" text-white font-medium px-8 py-3 rounded-full">
              {props.ta}
            </button>
            <button style={{background:props.color}} className=" text-white font-medium px-4 py-3 rounded-full">
              <i className="ri-arrow-right-up-line"></i>
            </button>
          </div>
        </div>
      </div>
    )
}




export default Rightcardcontent;