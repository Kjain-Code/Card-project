function Card(props){
    return (
       <div className="card">

            {/* Header */}
            <div className="header">
                <img src={props.logo} alt="Company logo" />
                <button className="save-button">Save</button>
            </div> 
            
            <div className="card-body">
                <p className="company"><span>{props.companyName}</span> • {props.time}</p>
                <h2 className="title">{props.title}</h2>
                <div className="buttons-div">
                    <button className="btn">{props.type}</button>
                    <button className="btn">{props.level}</button>
                </div>
            </div>

            <hr />
            {/* footer  */}
            <div className="card-footer">
                <div>
                <p className="salary">{props.salary}</p>
                <p className="location">{props.location}</p>
                </div>
                <button className="apply-btn">Apply now</button>
            </div>    
        </div>
    )
}

export default Card