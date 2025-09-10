const _404Page = () => {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          minHeight:'90vh',
          backgroundColor:"gray",
          color:'black'
        }}
      >
        <div className="container">
          <h1 style={{fontSize:'9rem',margin:'0px 0px'}}>404</h1>
          <h1 style={{fontSize:'6rem',margin:'0px 0px'}}>Not Found</h1>
          <p>the resource requested could not be found on this sever!</p>
        </div>
      </div>
    );
  };
  
  export default _404Page;
  