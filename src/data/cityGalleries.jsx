import { Camera, MapPin, Mountain, Coffee, Music, Building2, Ship, Landmark, Palmtree, Film } from 'lucide-react';
import moveInDayLA from '../assets/LosAngeles/Move-in-day-LA.mov';

export const cityGalleries = {
  'Los Angeles': [
    {
      title: "Downtown Los Angeles",
      description: "First day in LA move in day",
      image: moveInDayLA,
      icon: <Building2 size={24} className="text-white" />,
      isVideo: true
    },
    {
      title: "Hollywood",
      description: "Iconic landmarks & entertainment",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
      icon: <Film size={24} className="text-white" />
    },
    {
      title: "Downtown LA",
      description: "Urban skyline & architecture",
      image: "https://images.unsplash.com/photo-1534190239940-9ba8944ea261?auto=format&fit=crop&w=800&q=80",
      icon: <Building2 size={24} className="text-white" />
    },
    {
      title: "Griffith Observatory",
      description: "Panoramic city views",
      image: "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=800&q=80",
      icon: <Mountain size={24} className="text-white" />
    },
    {
      title: "Arts District",
      description: "Creative culture & cafes",
      image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=800&q=80",
      icon: <Coffee size={24} className="text-white" />
    }
  ],
  'San Francisco': [
    {
      title: "Golden Gate Bridge",
      description: "Iconic suspension bridge",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80",
      icon: <Landmark size={24} className="text-white" />
    },
    {
      title: "Cable Cars",
      description: "Historic transportation charm",
      image: "https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&w=800&q=80",
      icon: <MapPin size={24} className="text-white" />
    },
    {
      title: "Painted Ladies",
      description: "Victorian architecture",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80",
      icon: <Building2 size={24} className="text-white" />
    },
    {
      title: "Fisherman's Wharf",
      description: "Bay views & seafood",
      image: "https://images.unsplash.com/photo-1472745942893-3006c72f1b2e?auto=format&fit=crop&w=800&q=80",
      icon: <Ship size={24} className="text-white" />
    },
    {
      title: "Twin Peaks",
      description: "Sweeping city panoramas",
      image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80",
      icon: <Mountain size={24} className="text-white" />
    }
  ],
  'Houston': [
    {
      title: "Downtown Skyline",
      description: "Modern urban landscape",
      image: "https://images.unsplash.com/photo-1558644420-914e4f4a0dca?auto=format&fit=crop&w=800&q=80",
      icon: <Building2 size={24} className="text-white" />
    },
    {
      title: "Space Center",
      description: "NASA & space exploration",
      image: "https://images.unsplash.com/photo-1541873676-a18131494184?auto=format&fit=crop&w=800&q=80",
      icon: <Landmark size={24} className="text-white" />
    },
    {
      title: "Hermann Park",
      description: "Green spaces & gardens",
      image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=800&q=80",
      icon: <Mountain size={24} className="text-white" />
    },
    {
      title: "Museum District",
      description: "Art & culture",
      image: "https://images.unsplash.com/photo-1566127444263-a2d8d73c7c6e?auto=format&fit=crop&w=800&q=80",
      icon: <Camera size={24} className="text-white" />
    },
    {
      title: "Food Scene",
      description: "BBQ & diverse cuisine",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      icon: <Coffee size={24} className="text-white" />
    }
  ],
  'New Orleans': [
    {
      title: "French Quarter",
      description: "Historic heart & balconies",
      image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80",
      icon: <Building2 size={24} className="text-white" />
    },
    {
      title: "Jazz & Music",
      description: "Live performances everywhere",
      image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80",
      icon: <Music size={24} className="text-white" />
    },
    {
      title: "Mardi Gras",
      description: "Colorful celebrations",
      image: "https://images.unsplash.com/photo-1555400082-0addf5d4ca29?auto=format&fit=crop&w=800&q=80",
      icon: <Camera size={24} className="text-white" />
    },
    {
      title: "Architecture",
      description: "Creole & Colonial styles",
      image: "https://images.unsplash.com/photo-1568092806323-8ec13f95ab33?auto=format&fit=crop&w=800&q=80",
      icon: <Landmark size={24} className="text-white" />
    },
    {
      title: "Cafe Culture",
      description: "Beignets & coffee",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
      icon: <Coffee size={24} className="text-white" />
    }
  ]
};
