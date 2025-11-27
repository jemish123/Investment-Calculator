import logo from "../../assets/investment-calculator-logo.png";

export default function Header() {
    return (
        <header id="header">
            <img src={logo} alt="Interst Calculator Logo" />
            <h1>Interest Calculator</h1>
        </header>
    );
}