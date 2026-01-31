// import Counter from "./component/counter";
// import TodoList from "./component/TodoList";

// function App() {
//   return (
//     <>
//       <Counter />
//        <TodoList />
//     </>
//   );
// }

// export default App;

import Counter from "./component/counter";
import TodoList from "./component/TodoList";
import UserData from "./component/UserData";

function App() {
  return (
    <div className="space-y-20">
      <Counter />
      <TodoList />
      <UserData />
    </div>
  );
}

export default App;

