import "./Home.css";

export default function Home(){
  return(
    <div className="home">

      <h1>Welcome to Teacher Portal</h1>

      <img
        src="https://thumbs.dreamstime.com/b/animated-teacher-stands-near-blackboard-giving-presentation-welcoming-open-arms-great-visual-educational-content-371101932.jpg"
        alt="Teacher Teaching"
        className="home-img"
      />

      <p>
        The Teacher Portal helps schools manage teacher information easily.
        Teachers can register their details like name, subject, email and phone.
      </p>

    </div>
  )
}