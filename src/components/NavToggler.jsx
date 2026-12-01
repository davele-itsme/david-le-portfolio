import BurgerPkg from "@animated-burgers/burger-slip";
import "@animated-burgers/burger-slip/dist/styles.css";

const Burger = BurgerPkg.default || BurgerPkg;

function NavToggler({ isOpen = false, onClick }) {
  return <Burger isOpen={isOpen} onClick={onClick} className="burger" />;
}

export default NavToggler;
