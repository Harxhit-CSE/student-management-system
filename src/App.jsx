import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";

const USERS_KEY = "sms_users";
const SESSION_KEY = "sms_session";
const STUDENTS_KEY = "sms_students";
const CONTACT_KEY = "sms_messages";

function read(key, fallback = []) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

function Header({ user, onLogout }) {
  return <header className="header"><Link className="brand" to="/">🎓 Student<span>Hub</span></Link>
    <nav>
      <NavLink to="/" end>Home</NavLink><NavLink to="/register">Register</NavLink>
      {!user && <NavLink to="/login">Login</NavLink>}
      {user && <NavLink to="/dashboard">Dashboard</NavLink>}
      <NavLink to="/contact">Contact</NavLink><NavLink to="/about">About</NavLink>
      {user && <button className="link-button" onClick={onLogout}>Logout</button>}
    </nav>
  </header>;
}
function Footer() { return <footer>© {new Date().getFullYear()} StudentHub · Student Management System</footer>; }
function Layout({ children }) { return <main className="container">{children}</main>; }
function Home({ user }) {
  return <Layout><section className="hero"><div><p className="eyebrow">FULL STACK DEVELOPMENT PROJECT</p>
    <h1>Manage student information <span>with ease.</span></h1>
    <p className="lead">A simple and organized platform to register students, access accounts and manage student records.</p>
    <div className="actions"><Link className="btn primary" to={user ? "/dashboard" : "/register"}>{user ? "Open Dashboard" : "Get Started"}</Link><Link className="btn secondary" to="/about">Explore Project</Link></div>
  </div><div className="hero-card"><div className="hero-icon">🎓</div><h3>StudentHub</h3><p>One place for student records</p><div className="mini-stats"><div><b>01</b><small>Register</small></div><div><b>02</b><small>Login</small></div><div><b>03</b><small>Manage</small></div></div></div></section>
  <section className="feature-grid"><article className="feature"><h3>📝 Registration</h3><p>Create a student account with basic academic and contact information.</p></article><article className="feature"><h3>🔐 Login</h3><p>Access the dashboard using the registered email and password.</p></article><article className="feature"><h3>📊 Student Records</h3><p>Add, search, view and delete student records from the dashboard.</p></article></section></Layout>;
}
function Register({ onRegister }) {
  const [form,setForm]=useState({name:"",email:"",rollNo:"",course:"",password:""});
  const [msg,setMsg]=useState(""); const [error,setError]=useState("");
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  function submit(e){e.preventDefault();setMsg("");setError("");
    if(Object.values(form).some(v=>!v.trim())) return setError("Please complete all fields.");
    const result=onRegister(form); if(result.error) setError(result.error); else setMsg("Registration successful. You can now log in.");
    if(!result.error)setForm({name:"",email:"",rollNo:"",course:"",password:""});
  }
  return <Layout><section className="form-card"><p className="eyebrow">CREATE ACCOUNT</p><h2>Student Registration</h2><p className="muted">Enter your details to create an account.</p>
    {error&&<p className="alert error">{error}</p>}{msg&&<p className="alert success">{msg}</p>}
    <form onSubmit={submit} className="form-grid">
      <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your full name"/></label>
      <label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="name@example.com"/></label>
      <label>Roll number<input name="rollNo" value={form.rollNo} onChange={change} placeholder="University roll number"/></label>
      <label>Course / Branch<input name="course" value={form.course} onChange={change} placeholder="e.g. B.Tech CSE"/></label>
      <label className="full">Password<input type="password" minLength="6" name="password" value={form.password} onChange={change} placeholder="At least 6 characters"/></label>
      <button className="btn primary full">Create Account</button>
    </form><p className="muted center">Already registered? <Link to="/login">Login here</Link></p>
  </section></Layout>;
}
function Login({ onLogin }) {
  const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");
  function submit(e){e.preventDefault();const r=onLogin(email,password);if(r.error)setError(r.error);}
  return <Layout><section className="form-card narrow"><p className="eyebrow">WELCOME BACK</p><h2>Student Login</h2><p className="muted">Sign in to open your student dashboard.</p>
    {error&&<p className="alert error">{error}</p>}<form onSubmit={submit} className="stack">
      <label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/></label>
      <label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></label>
      <button className="btn primary">Login</button></form>
    <p className="muted center">New student? <Link to="/register">Create an account</Link></p>
  </section></Layout>;
}
function Dashboard({ user }) {
  const [students,setStudents]=useState(()=>read(STUDENTS_KEY));
  const [query,setQuery]=useState("");
  const [form,setForm]=useState({name:"",rollNo:"",course:"",email:""});
  const [message,setMessage]=useState("");
  useEffect(()=>save(STUDENTS_KEY,students),[students]);
  const visible=useMemo(()=>students.filter(s=>[s.name,s.rollNo,s.course,s.email].join(" ").toLowerCase().includes(query.toLowerCase())),[students,query]);
  function add(e){e.preventDefault();if(Object.values(form).some(v=>!v.trim()))return;
    if(students.some(s=>s.rollNo.toLowerCase()===form.rollNo.toLowerCase())){setMessage("A student with this roll number already exists.");return;}
    setStudents([...students,{...form,id:Date.now()}]);setForm({name:"",rollNo:"",course:"",email:""});setMessage("Student record added.");
  }
  function remove(id){setStudents(students.filter(s=>s.id!==id));}
  return <Layout><div className="page-heading"><div><p className="eyebrow">STUDENT PORTAL</p><h2>Welcome, {user.name}</h2><p className="muted">Manage student records from your dashboard.</p></div><div className="count-card"><b>{students.length}</b><span>Total records</span></div></div>
    <section className="dashboard-grid"><article className="panel"><h3>Add Student Record</h3>{message&&<p className="alert success">{message}</p>}<form className="stack" onSubmit={add}>
      <label>Student name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
      <label>Roll number<input required value={form.rollNo} onChange={e=>setForm({...form,rollNo:e.target.value})}/></label>
      <label>Course<input required value={form.course} onChange={e=>setForm({...form,course:e.target.value})}/></label>
      <label>Email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
      <button className="btn primary">Add Student</button></form></article>
    <article className="panel records"><div className="records-head"><h3>Student Records</h3><input className="search" placeholder="Search records..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
      {visible.length===0?<p className="empty">No student records found. Add a record to get started.</p>:<div className="table-wrap"><table><thead><tr><th>Name</th><th>Roll No.</th><th>Course</th><th>Email</th><th>Action</th></tr></thead><tbody>{visible.map(s=><tr key={s.id}><td>{s.name}</td><td>{s.rollNo}</td><td>{s.course}</td><td>{s.email}</td><td><button className="delete" onClick={()=>remove(s.id)}>Delete</button></td></tr>)}</tbody></table></div>}</article></section>
    <p className="note">Demo note: records are stored in this browser only. Clearing browser storage will remove them.</p>
  </Layout>;
}
function Contact() {
  const [form,setForm]=useState({name:"",email:"",subject:"",message:""});const [sent,setSent]=useState(false);
  function submit(e){e.preventDefault();save(CONTACT_KEY,[...read(CONTACT_KEY),{...form,date:new Date().toISOString()}]);setForm({name:"",email:"",subject:"",message:""});setSent(true);}
  return <Layout><section className="form-card"><p className="eyebrow">GET IN TOUCH</p><h2>Contact Us</h2><p className="muted">Send a message or question about the project.</p>{sent&&<p className="alert success">Your message has been saved in this browser demo.</p>}
    <form className="stack" onSubmit={submit}><label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Subject<input required value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/></label><label>Message<textarea required rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><button className="btn primary">Send Message</button></form>
  </section></Layout>;
}
function About(){return <Layout><section className="content-card"><p className="eyebrow">ABOUT THE PROJECT</p><h2>Student Management System</h2><p className="lead">A web-based academic project demonstrating how React components, client-side routing, forms and browser storage can work together.</p>
  <h3>Project objectives</h3><ul><li>Provide a simple student registration and login interface.</li><li>Navigate between pages without full browser reloads.</li><li>Maintain a basic student record list with add, search and delete operations.</li><li>Practice component-based frontend development.</li></ul>
  <h3>Scope and limitations</h3><p>This version uses LocalStorage and is intended for learning and demonstration. It does not provide a shared database, secure server-side authentication, role-based access control or multi-device synchronization.</p>
  <h3>Technology stack</h3><p>React, JavaScript, CSS, React Router DOM, Vite and browser LocalStorage.</p></section></Layout>;}
function Protected({user,children}){return user?children:<Navigate to="/login" replace/>;}

export default function App(){
  const [user,setUser]=useState(()=>read(SESSION_KEY,null));
  const navigate=useNavigate();
  function register(data){const users=read(USERS_KEY);if(data.password.length<6)return {error:"Password must contain at least 6 characters."};
    if(users.some(u=>u.email.toLowerCase()===data.email.toLowerCase()))return {error:"This email is already registered."};
    save(USERS_KEY,[...users,{...data,email:data.email.toLowerCase()}]);return {ok:true};}
  function login(email,password){const found=read(USERS_KEY).find(u=>u.email===email.toLowerCase()&&u.password===password);
    if(!found)return {error:"Incorrect email or password. Please register first."};
    const session={name:found.name,email:found.email,rollNo:found.rollNo,course:found.course};save(SESSION_KEY,session);setUser(session);navigate("/dashboard");return {ok:true};}
  function logout(){localStorage.removeItem(SESSION_KEY);setUser(null);navigate("/");}
  return <><Header user={user} onLogout={logout}/><Routes>
    <Route path="/" element={<Home user={user}/>}/><Route path="/register" element={<Register onRegister={register}/>}/>
    <Route path="/login" element={user?<Navigate to="/dashboard"/>:<Login onLogin={login}/>}/>
    <Route path="/dashboard" element={<Protected user={user}><Dashboard user={user}/></Protected>}/>
    <Route path="/contact" element={<Contact/>}/><Route path="/about" element={<About/>}/>
    <Route path="*" element={<Layout><section className="content-card"><h2>404 – Page not found</h2><Link to="/">Return home</Link></section></Layout>}/>
  </Routes><Footer/></>;
}