import { createElement, useEffect, useState } from "react";

function App() {

const [mousePos, setMousePos] = useState({x:0, y:0});
const [relMousePos, setRelMousePos] = useState({x:0, y:0});
const [fireworks, setFireworks] = useState([]);
const [hearts, setHearts] = useState([]);

  const handleMouseMove = (event) => {
    setMousePos({ x: event.clientX, y: event.clientY });
    setRelMousePos({x: event.clientX - (window.innerWidth / 2), y: event.clientY - (window.innerHeight / 2)});
  }

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  },[]);


  const SpawnFirework = (x = 0, endY = 0, duration = 2) => {
    console.log("Created Firework")
    setFireworks(list => [...list, 
      {
        id: crypto.randomUUID(),
        x, y: window.innerHeight, endY, duration
      }]);
  };

  const SpawnHeart = (x, y, size = 1, duration = 8) => {
    setHearts(list => [...list,
      {
        id: crypto.randomUUID(),
        x, y, size, duration,
      }
    ])
  };

  const KillFirework = (id, x, y) => {
    console.log(`Killing Firework with ID: ${id}`);
    setFireworks(list => list.filter(fw => fw.id !== id));
    
    SpawnHeart(x, y);
  };

  const KillHeart = (id) => {
    console.log(`Killing heart with id: ${id}`);
    setHearts(list => list.filter(hrt => hrt.id !== id));
  };

  return (
    <div className="App" onMouseDown={() => {SpawnFirework(mousePos.x, mousePos.y)}}>
      <h1>Mouse Position</h1>
      <p>X: {mousePos.x}, Y: {mousePos.y}</p>
      <p>Rel X = {relMousePos.x} y= {relMousePos.y}</p>

      {
        fireworks.map(fw => (
          <div key={fw.id} className="firework" 
          style=
          {{
            left: fw.x, top: fw.y,
            '--fw-y': `${fw.y}px`,
            '--fw-end-y': `${fw.endY}px`,
            '--fw-duration': `${fw.duration}s`,
          }}
          onAnimationEnd={() => {KillFirework(fw.id, fw.x, fw.endY)}}
          >
          </div>
        ))}
      
      {
        hearts.map(hrt => (
          <div
            key={hrt.id}
            className="heart"
            style={{
              left: hrt.x,
              top: hrt.y,
              '--hrt-size': `${hrt.size * 100}px`,
              '--hrt-duration': `${hrt.duration}s`,
            }}
            onAnimationEnd={() => {KillHeart(hrt.id)}}
          />
        ))}
    </div>
  )
}

export default App