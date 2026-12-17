import React from 'react' 
import { Routes, Route } from 'react-router-dom'
import Home from './pages/student/Home.jsx'
import CoursesList from './pages/student/CoursesList.jsx'
import CourseDetails from './pages/student/CourseDetails.jsx'
import MyEnrollments from './pages/student/MyEnrollments.jsx'
import Player from './pages/student/Player.jsx'
import Educator from './pages/educator/Educator.jsx'
import Dashboard from './pages/educator/Dashboard.jsx'
import AddCourse from './pages/educator/AddCourse.jsx'
import MyCourses from './pages/educator/MyCourses.jsx'
import Loading from './components/student/Loading.jsx'
import StudentsEnrolled from './pages/educator/StudentsEnrolled.jsx'
import Navbar from './components/student/Navbar.jsx'
import "quill/dist/quill.snow.css";
import { useMatch } from 'react-router-dom'
const App = () => {
  const isEducatorRoute = useMatch('/educator/*') //iska matlab ye h ki agar user educator route pe h to navbar show na ho otherwise show ho. and * ka matlab h ki educator ke andar jitne bhi routes h unke liye ye condition apply hoga. matlab agar isEducatorRoute true hoga to navbar show nahi hoga otherwise show hoga. false hone par show karana hai
  return  (
  <div className='text-default min-h-screen bg-white'> 
  {!isEducatorRoute && <Navbar/>}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/course-list" element={<CoursesList/>} />
      <Route path="/course-list/:input" element={<CoursesList />} />
      <Route path="/course/:id" element={<CourseDetails />} />
      <Route path="/my-enrollments" element={<MyEnrollments />} />
      <Route path="/player/:courseID" element={<Player />} />
      <Route path="/loading/:path" element={<Loading/>} />
      <Route path="/educator" element={<Educator />} >  
      <Route index element={<Dashboard />} />
      <Route path="/educator" element={<Dashboard />} />
      <Route path="add-course" element={<AddCourse />} />
      <Route path="my-course" element={<MyCourses />} />
      <Route path="student-enrolled" element={<StudentsEnrolled />} />

</Route>
    </Routes>
  </div>)
}

export default App
