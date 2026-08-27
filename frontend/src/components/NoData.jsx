import NoDataFound from "../public/no-data.jpg"
import { Box,Typography } from "@mui/material"

export default function NoData(){
    return(
        <Box sx={{display:'flex',justifyContent:"center",flexDirection:'column',alignItems:"center",height:"100%"}}>
            <img src={NoDataFound} heigt={500} Width={500}/>
            <Typography>No Data Found </Typography>
        </Box>
    )
}