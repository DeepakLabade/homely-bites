import { Link } from "react-router-dom"
import { Banknote, Clock, Dot } from "lucide-react"
import { Kitchen } from "@/types"
import { AspectRatio } from "./ui/aspect-ratio"

type Props = {
  kitchen: Kitchen
}

// const SearchResultCard = ({ kitchen }: Props) => {
//   return (
//     <Link
//       to={`/detail/${kitchen._id}`}
//       className="grid lg:grid-cols-[2fr_3fr] gap-5 group"
//     >
//       <AspectRatio ratio={50 / 16}>
//         <img
//           src={kitchen.imageUrl}
//           alt=""
//           className="rounded-md w-full h-full object-cover"
//         />
//       </AspectRatio>

//       <div>
//         <h3 className="text-2xl font-bold tracking-tight mb-2 group-hover:underline">
//           {kitchen.kitchenName}
//         </h3>

//         <div id="card-content" className="grid md:grid-cols-2 gap-2">
//           <div className="flex flex-row flex-wrap">
           
//           </div>

//           <div className="flex gap-2 flex-col">
//             <div className="flex flex-row items-center gap-1 text-green-600">
//               <Clock className="text-green-600" />
//               {kitchen.averageTime} mins
//             </div>

//             <div className="flex flex-row items-center gap-1">
//               <Banknote />
//             </div>
//           </div>
//         </div>
//       </div>
//     </Link>
//   )
// }

// export default SearchResultCard


import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

const SearchResultCard = ({ kitchen }: Props) => {
  return (
    <Link to={`/detail/${kitchen._id}`}>
      <Card sx={{ maxWidth: 345, width: 300, height: 400 }}> {/* Fixed card width */}
        <CardActionArea sx={{ height: '100%' }}>
          <AspectRatio ratio={16 / 16}>
            <img
              src={kitchen.imageUrl}
              alt=""
              className="rounded-md w-full h-full object-cover"
            />
          </AspectRatio>
          <CardContent sx={{ height: 140, overflow: 'hidden' }}> {/* Fixed content height */}
            <Typography gutterBottom variant="h5" component="div" noWrap>
              {kitchen.kitchenName}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: 2,
                overflow: 'hidden',
              }}
            >
              {kitchen.address}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </Link>
  );
};



export default SearchResultCard