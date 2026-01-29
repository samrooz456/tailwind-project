import Rightcardcontent from "./Rightcardcontent";

const Rightcard = (props) => {
  return (
    <div className="h-full shrink-0 overflow-hidden relative  w-70 bg-red-600 rounded-3xl">
      <img
        className="h-full w-full object-cover"
        src={props.img}
      />
    <Rightcardcontent ta={props.ta} id={props.id} color={props.color}/>
    </div>
  );
};

export default Rightcard;
