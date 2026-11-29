import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function DeleteTeacher(){
    return(
        <div  className="d-flex flex-column align-items-center justify-content-center min-vh-100">
             <h2 className='mb-3 '>Delete Teacher</h2>
              <div className="mb-3"> 
                     <TextField id="outlined-basic" label="email" variant="outlined" />
                     </div>

         <div>
         <Button variant="contained">Delete Teacher</Button>
        </div>
        </div>
    )
}