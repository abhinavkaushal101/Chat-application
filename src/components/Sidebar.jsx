import ChatSearchBar from "./ChatSearchBar";
import { EllipsisVertical } from 'lucide-react';
import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';


export default function Sidebar({ menuOpen }) {
 const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };


  const users = [
    {
      id:0,
      logo:"https://img.freepik.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?semt=ais_incoming&w=740&q=80",
      name:"Abhinav",
      description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos,corrupti."
    },
        {
      id:1,
      logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA_7m_9vBbVqpkuEpWKSTPp6py-Lzb__UBcQ&s",
      name:"sachin sharma",
      description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos,corrupti."
    },
        {
      id:2,
      name:"Aadarsh gurjar",
      logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoFRQjM-wM_nXMA03AGDXgJK3VeX7vtD3ctA&s",
      description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos,corrupti."
    },
        {
      id:3,
      logo:"https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name:"Neha mourya",
      description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos,corrupti."
    },
        {
      id:4,
      logo:"https://imgv3.fotor.com/images/slider-image/A-clear-image-of-a-woman-wearing-red-sharpened-by-Fotors-image-sharpener.jpg",
      name:"Pathariyaa",
      description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos,corrupti."
    },
    {
      id:5,
      logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoFRQjM-wM_nXMA03AGDXgJK3VeX7vtD3ctA&s",
      name:"Anshul Babu😘",
      description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos,corrupti."
    },
       
  ]
  return (
    <div
      className={`${
        menuOpen ? "w-full md:w-md " : "hidden  md:flex md:w-md py-3.5"
      } bg-white border-r border-gray-200 flex flex-col`}
    >
      <div className="flex justify-between items-center px-3">
        <div className="p-4 font-bold text-xl cursor-default">Friendzzz</div>
      <div className="cursor-pointer">
        <div>
      <Button
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
          <EllipsisVertical style={{color:"black"}} />
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
        }}
      >
        <MenuItem onClick={handleClose}>Profile</MenuItem>
        <MenuItem onClick={handleClose}>My account</MenuItem>
        <MenuItem onClick={handleClose}>Logout</MenuItem>
      </Menu>
    </div>
      </div>
      </div>
     <div>
      <div> <ChatSearchBar/></div>
       <div className="flex-1 pt-6 overflow-y-scroll md:h-[70vh] scrollbar-hide ">
        {users.map((value,idx)=>(
          <div className="sm:px-6 px-2 py-2 hover:bg-gray-100 cursor-pointer">
          <div className="flex p-2 space-x-4 items-center">
            <div className=" overflow-hidden rounded-full w-12 h-12">
              <img
                className="h-[100%] w-[100%] object-cover"
                src={value.logo}
                alt=""
              />
            </div>
            <div>
              <h3>{value.name}</h3>
              <div className="w-xs overflow-hidden">
                <p className="text-xs whitespace-nowrap text-gray-700">
                  {value.description}
                </p>
              </div>
            </div>
          </div>
        </div>
        ))}
       
      </div>
     </div>
    </div>
  );
}
