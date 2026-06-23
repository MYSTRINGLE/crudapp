import Button from "./button";

function Staff({name , profession, position, datehired}){
    return(
   <>      
<h2>Name:{name}</h2>
<h3>Profession:{profession}</h3>
<h3>Positon:{position}</h3>
<h4>Date Hired:{datehired}</h4>
</>
    )
}

let About =(props)=>{
    return(
        <>
        <h1>Welcome People</h1>
        <p>we are the brillant future generation developers meet out staff members </p>
         <h1>Micheal jackson</h1>


         <button text ="Read more"color="pink"/>
         <Staff
         name={"janet jackson"}
         profession={"cloud "}
         position={"second lead"}
         datehired={"21 may 2025"}


         />
         <Staff
         name={"roi jackson"}
         profession={"web developer "}
         position={"second lead"}
         datehired={"11 may 2024"}
/>
<Staff
         name={"james jackson"}
         profession={"IT "}
         position={"second lead"}
         datehired={"01 may 2022"}
/>
        </>

    )
}

export default About


