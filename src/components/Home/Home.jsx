import CommonHeadingProps from '../CommonHeadingProps/CommonHeadingProps';
import './Home.css'
const Home=()=>{
    
return(
    <div>
        {/* hero section start */}
        <div>
        <img className="heroimg" src="https://media.istockphoto.com/id/1133924836/photo/programming-code-abstract-technology-background-of-software-developer-and-computer-script.webp?a=1&b=1&s=612x612&w=0&k=20&c=rwsk6x6A-23K4hCcMwX7fsTXPQglvwKEhN49fqBebIg=" alt="image 1" />
    </div>
    {/* hero section end */}
    
    {/* card section start */}

    <CommonHeadingProps name="ACC Full Stack"/>
    <div className="flex cardsec">

    {/*card 1 start */}

<div className="cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 ">
  <a href="#">
    <img className="cimg rounded-t-lg" src="https://inside.java/images/java-logo-vert-blk.png" alt="react" />
  </a>
  <div className="p-5">
    <a href="#">
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Java</h5>
    </a>
    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
    <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
      Contact Us
      <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
      </svg>
    </a>
  </div>
</div>
{/*card 1 end */}

{/*card 2 start */}

<div className="cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
  <a href="#">
    <img className="cimg rounded-t-lg" src="https://miro.medium.com/v2/resize:fit:1400/0*y6IcBe5J1AdALzXw.png" alt="react"/>
  </a>
  <div className="p-5">
    <a href="#">
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">React Js</h5>
    </a>
    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
    <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
      Contact Us
      <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
      </svg>
    </a>
  </div>
</div>
{/*card 2 end */}

{/* card 3 start */}

<div className="cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
  <a href="#">
    <img className="cimg rounded-t-lg " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsHkyyFrEu8sOjNi3aIM_QvPKAg03apoovfA&s" alt="mysql" />
  </a>
  <div className="p-5">
    <a href="#">
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">My SQL</h5>
    </a>
    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
    <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
      Contact Us
      <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
      </svg>
    </a>
  </div>
</div>
{/*card 3 end */}
    </div>
{/* card section end */}


{/* Information section start */}

<div className='info'>
  <div>
    <center><h1 className='text-2xl font-bold text-blue-500'>Java Full Stack Development</h1></center>
  </div>
<br /><br />
  <div>
  <p>Java full stack content includes core Java, front-end technologies like HTML, CSS, and JavaScript, and back-end frameworks such as Spring Boot and Hibernate. Essential skills also cover database management (e.g., MySQL), version control with Git, building REST APIs, and DevOps practices. </p>
  </div>
</div>

{/* Information section end */}
    </div>
);
}
export default Home; 