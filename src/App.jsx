import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";

const App = () => {
  const user = [
    {
      img: "https://images.unsplash.com/photo-1769399287930-7cdddd98ef3a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8",
      color: "yellow",
      tag: "Satisfied",
    },
    {
      img: "https://images.unsplash.com/photo-1769437238251-cd3517d8d97a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5fHx8ZW58MHx8fHx8",
      color: "orange",
      tag: "Underserved",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1769008645962-f99a4fa5950d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNnx8fGVufDB8fHx8fA%3D%3D",
      color: "blue",
      tag: "Underbanked",
    },
    {
      img: "https://images.unsplash.com/photo-1769125087746-aa6891859105?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxN3x8fGVufDB8fHx8fA%3D%3D",
      color: "red",
      tag: "Banking",
    },
  ];

  return (
    <div>
      <Section1 user={user} />
      <Section2 />
    </div>
  );
};

export default App;
