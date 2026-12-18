import "./RentPanel.css";

import {useState} from "react";




function RentPanel() {
  const [hours, setHours] = useState(1);
  const[hasHelmet, setHasHelmet] = useState<boolean>(false);
  const incHours = () => {
    if (hours < 10)
      setHours(hours=>hours + 1);
  }
  const decHours = () => {
    if (hours > 1)
      setHours(hours=>hours - 1);
  }
  const toggleHelmet = () => {
    setHasHelmet(!hasHelmet);
  };
  const reset = () => {
    setHours(1);
    setHasHelmet(false);
  };
  const hasDiscount = hours >= 5;
  const total = hours * 300 * (hasDiscount ? 0.8 : 1) + (hasHelmet ? 150 : 0);
  return (
    <div className="rent_card">
      <div className="rent_card-block">
        <h2>Аренда велосипедов</h2>
        <p>Цена за 1 час : <span id="rentPrice">300</span> Р</p>
      </div>

      <div className="rent_input">
        <button onClick={decHours} id="minus" className="rentBtn">-</button>
        <button id="count" className="rentBtn">{hours}</button>
        <button onClick={incHours}  disabled={hours >=10}  id="plus" className="rentBtn">+</button>
      </div>
      <div className="rent_options">
        <label htmlFor="options_checkbox">
          Добавить защитный шлем :
          <span id="slamPrice">150</span> Р</label
        >
        <input type="checkbox" id="options_checkbox"
               checked={hasHelmet}
               onChange={toggleHelmet}/>
      </div>
      <button onClick={reset} id="throwOff" className="rent_card-btn">
        Сбросить параметры
      </button>
      <div className="total_block">
        <p>К оплате : <span id="total">{total}</span> Р</p>
      </div>
      <p id="discount" className={hasDiscount ? "hidden_alert" : "hidden"}>
        Вам доступна скидка 20 % !
      </p>
    </div>
  )
}

export default RentPanel;