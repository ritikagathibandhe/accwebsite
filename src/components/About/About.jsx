import CommonHeadingProps from "../CommonHeadingProps/CommonHeadingProps";

const About= ()=>{
    
    return(
      
      <div className="p-3">
        <CommonHeadingProps name="ACC About"/>
        <div className="flex bg-slate-400 ">

          <div>
              <img src="https://images.unsplash.com/photo-1595776613215-fe04b78de7d0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" alt="img1" />
          </div>


          <div className="p-3 pt-5">
            <p>A programming language is a formal language consisting of a set of instructions used to communicate with a computer and create software programs, applications, or other sets of instructions for computers to execute. These languages bridge the gap between human logic and machine execution, allowing developers to translate human-readable commands into machine-understandable instructions.</p>
          </div>

        </div>
        </div>
    )
}
export default About;