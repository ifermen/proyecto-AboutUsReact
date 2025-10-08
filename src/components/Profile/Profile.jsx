import './Profile.css'

const Profile = ({imgUrl,tittle,mail,text,skills}) => {
    return(
        <div className="profile">
            <img className="imgCard" src={imgUrl} alt="Profile image"/>
            <div className="cardBody">
                <h2>{tittle}</h2>
                <a href={"mailto:" + mail}>{mail}</a>
                <p>{text}</p>
                <div className="skills">
                {skills.map((skill,index) => (
                    <label key={index} className="pill">{skill}</label>
                ))}
                </div>
            </div>
        </div>
    );
}

export default Profile;