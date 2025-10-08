import Header from "../Header/Header";
import Profile from "../Profile/Profile";
import './AboutUs.css'

const urlImg = "https://www.dzoom.org.es/wp-content/uploads/2011/08/insp-cuadradas-1.jpg";
const text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const AboutUs = () => {
    const skills = ["Spring Boot","React","Angular","Java"];
    return (
        <>
        <Header title="About us"></Header>
        <div className="profiles">
            <Profile imgUrl={urlImg} tittle={"Iván Fernández Méndez"} text={text} mail={"ivan@gmail.com"} skills={skills}></Profile>
            <Profile imgUrl={urlImg} tittle={"Iván Fernández Méndez"} text={text} mail={"ivan@gmail.com"} skills={skills}></Profile>
        </div>
        </>
    );
}

export default AboutUs;