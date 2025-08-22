import { useEffect, useState } from "react";
import style from "./CurrTime.module.css";

const CurrTime = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  return (
    <div className={style.clockContainer}>
      <h2 className={style.clockTitle}>Bhart Analog Clock</h2>
      <div className={style.clock}>
        <div
          className={style.hourHand}
          style={{
            transform: `rotate(${(hours % 12) * 30 + minutes * 0.5}deg)`,
          }}
        ></div>
        <div
          className={style.minuteHand}
          style={{ transform: `rotate(${minutes * 6}deg)` }}
        ></div>
        <div
          className={style.secondHand}
          style={{ transform: `rotate(${seconds * 6}deg)` }}
        ></div>
        <div className={style.clockCenter}></div>
        <div className={style.clockNumbers}>
          {[...Array(12)].map((_, index) => (
            <div
              key={index}
              className={style.number}
              style={{
                transform: `rotate(${index * 30}deg)`,
              }}
            >
              <span style={{ transform: `rotate(-${index * 30}deg)` }}>
                {index === 0 ? 12 : index}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CurrTime;
