// App.jsx
// Завдання 3: Інтеграція всіх компонентів у кореневий App
import { courses } from "./coursesData";
import CoursesList from "./components/CoursesList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <CoursesList courses={courses} />
    </div>
  );
}

export default App;
