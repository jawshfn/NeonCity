import { gsap } from "gsap";
import '../styles/StartScreen.css';
import { useNavigate } from 'react-router-dom';

function StartScreen() {
  const navigate = useNavigate();
  const backgroundImage = `${process.env.PUBLIC_URL}/images/neon-city5.png`;

  function handleStartClick() {
    gsap.to(".start-screen", {
      duration: 0.5,
      opacity: 0,
      y: -100,
      onComplete: () => {
        navigate('/game');
      }
    });
  }

  return (
    <div
      onClick={handleStartClick}
      className="start-screen"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
     <h1>Tap to Start</h1> 
      
    </div>
);
}

export default StartScreen;
