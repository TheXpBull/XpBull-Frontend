import { NavLink } from "react-router";

function Button ({buttonName, to}){
  if(to){
    return(
      <NavLink to={to} end={to == "/"} className={({isActive})=>(isActive ? "button active" : "button")}>
        {buttonName}
      </NavLink>
    );}

    return <button className="button">{buttonName}</button>;
  }
export default Button