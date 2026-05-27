import React from "react"
class UserClass extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            userInfo: {
                name: "Dummy",
                bio: "Default",            },
        }; 
    }
    async componentDidMount() {
        const data = await fetch("https://api.github.com/users/DhanashriWagh");
        const json = await data.json();
        console.log(json);
        this.setState({
            userInfo: json,
        });
    }
    render() {
        const {name, bio, avatar_url} = this.state.userInfo;
        return(
        <div className='user-card'>
            <img src={avatar_url}/>
            <h1>{name}</h1>
            <p>{bio}</p>
        </div>
        )
    }
}

export default UserClass;