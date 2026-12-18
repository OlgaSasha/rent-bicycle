import "./Header.css";



function Header() {
  return (
    <div className = "header">
      <div className= "header_content container">
        <span className= "logo">ВелоПрокат</span>
        <ul className="header_list">
          <li className="header_item"><a href="#">Каталог</a></li>
          <li className="header_item"><a href="#">Условия</a></li>
          <li className="header_item"><a href="#">Контакты</a></li>
        </ul>



      </div>


    </div>
  )
}


export default Header;