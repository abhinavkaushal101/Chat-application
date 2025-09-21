import Navbar from "../components/Navbar";
import Login from "./Login";

export default function Home() {
  return (
    <div>
        <Navbar/>
    <div className="flex flex-col md:flex-row h-screen">
      {/* Left Section */}
      <div style={{backgroundImage:"url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS96OfTAHvpPBFCUD8XfhqvoImtUl7QGzWSgA&s)",backgroundSize:"",backgroundRepeat:""}} className="flex flex-col items-center justify-center flex-1 bg-gradient-to-br from-purple-600 to-blue-500 text-white p-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Welcome to Our Landing Page
        </h1>
        <p className="text-lg md:text-xl mb-8">
          We create modern, responsive websites for your business.
        </p>
        <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-gray-100 transition">
          Get Started
        </button>
      </div>

      {/* Right Section */}
      <div className="flex-1 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://picsum.photos/800/800?grayscale')" }}>
            <Login/>
      </div>
    </div>
    </div>
  );
}
