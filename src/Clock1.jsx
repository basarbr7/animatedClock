import { useState, useEffect } from "react";

// Segment positions for each digit (0–9)
const DIGIT_SEGMENTS = {
  0: [
    [90, 180], [270, 180],
    [0, 180], [0, 180],
    [0, 90], [0, 270],
  ],
  1: [
    [225, 225], [180, 180],
    [225, 225], [0, 180],
    [225, 225], [0, 0],
  ],
  2: [
    [90, 90], [270, 180],
    [90, 180], [0, 270],
    [0, 90], [270, 270],
  ],
  3: [
    [90, 90], [270, 180],
    [90, 90], [0, 270],
    [90, 90], [0, 270],
  ],
  4: [
    [180, 180], [180, 180],
    [0, 90], [0, 270],
    [225, 225], [0, 0],
  ],
  5: [
    [90, 180], [270, 270],
    [0, 90], [180, 270],
    [90, 90], [270, 0],
  ],
  6: [
    [90, 180], [270, 270],
    [0, 90], [180, 270],
    [90, 0], [270, 0],
  ],
  7: [
    [90, 90], [270, 180],
    [225, 225], [180, 0],
    [225, 225], [0, 0],
  ],
  8: [
    [90, 180], [270, 180],
    [0, 90], [0, 270],
    [90, 0], [270, 0],
  ],
  9: [
    [90, 180], [270, 180],
    [0, 90], [0, 270],
    [90, 90], [270, 0],
  ],
};

function Clock({ hourAngle, minuteAngle, animate, initial }) {
  return (
    <svg viewBox="0 0 100 100" className="clock">
      <line
        x1="50"
        y1="4"
        x2="50"
        y2="50"
        stroke="#FF2D00"
        strokeWidth={10}
        style={{
          transformOrigin: "50% 50%",
          transform: `rotate(${initial ? 0 : minuteAngle}deg)`,
          transition: animate ? "transform 15s ease-in-out" : "none",
        }}
      />
      <line
        x1="50"
        y1="14"
        x2="50"
        y2="50"
        stroke="#0050FF"
        strokeWidth={10}
        style={{
          transformOrigin: "50% 50%",
          transform: `rotate(${initial ? 0 : hourAngle}deg)`,
          transition: animate ? "transform 15s ease-in-out" : "none",
        }}
      />
      <circle cx="50" cy="50" r="5" fill="#FAAB00" />
    </svg>
  );
}

function Clock1() {
  const [time, setTime] = useState("");
  const [animate, setAnimate] = useState(false);
  const [initial, setInitial] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();

      // 12-hour format
      hours = hours % 12 || 12;

      const formattedTime = `${hours.toString().padStart(2, "0")} ${minutes
        .toString()
        .padStart(2, "0")}`;

      setTime(formattedTime);
      setAnimate(true);

      //  initial 0° reset
      setTimeout(() => setInitial(false), 200);
    };

    updateTime();

    // Update every 20 seconds
    const interval = setInterval(updateTime, 20000);

    return () => clearInterval(interval);
  }, []);

  const digits = time.split("");

  return (
    <div className="container">
      <h2 className="text-2xl font-bold mb-4">{time}</h2>

      <div className="row">
        {digits.map((digit, Index) => {
          const segments = DIGIT_SEGMENTS[digit] || [];
          return (
            <div key={Index}>
              {[0, 1, 2].map((row) => (
                <div key={row} className="flex justify-center">
                  {segments
                    .slice(row * 2, row * 2 + 2)
                    .map(([hourAngle, minuteAngle], i) => (
                      <Clock
                        key={i}
                        hourAngle={hourAngle}
                        minuteAngle={minuteAngle}
                        animate={animate}
                        initial={initial}
                      />
                    ))}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Clock1;
