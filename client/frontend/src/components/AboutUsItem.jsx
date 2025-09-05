function AboutUsItem({item}) {
    return ( 
        <div className="col-lg-4 col-md-12 col-sm-12 d-flex flex-column align-items-center">
            <div className="d-flex">
                <img  className="aboutUsItemImage" src={"/images/"+item.image}></img>
                <h1>{item.title}</h1>
            </div>
            <div><p>{item.description}</p></div>
            
        </div>
     );
}

export default AboutUsItem;