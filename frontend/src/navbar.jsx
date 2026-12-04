import Button from "./button";

function NavBar (){

  return(
    <>
      <div className="navbar">
        <div className="selectContent">
          <Button buttonName="Home" to="/"/>
            {/* <i class="fa-regular fa-house"></i> */}
         
          <Button buttonName="Explore"  to="/explore"/>
          <Button buttonName="Network"  to="/network"/>
          <Button buttonName="Thoughts"  to="/thoughts"/>
        </div>
        <div className="notification">

        </div>
        <div className="userProfile">

        </div>
      </div>
    </>
  );
}

export default NavBar