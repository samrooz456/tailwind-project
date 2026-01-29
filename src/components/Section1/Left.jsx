
import Arrowleft from "./Arrowleft";
import Heroleft from "./Heroleft";

const Left = () => {
  return (
    <div className="h-full w-1/3 flex flex-col justify-between">
      <Heroleft />
      <Arrowleft />
    </div>
  );
};

export default Left;
